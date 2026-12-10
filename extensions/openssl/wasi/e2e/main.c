/* Hash a known vector with EVP, complete a DTLS and a QUIC handshake in-process over datagram pairs,
 * and print a PASS marker with the runtime version. */
#include <stdint.h>
#include <stdio.h>
#include <string.h>
#include <unistd.h>

#include <arpa/inet.h>
#include <netinet/in.h>

#include <openssl/bio.h>
#include <openssl/crypto.h>
#include <openssl/err.h>
#include <openssl/evp.h>
#include <openssl/opensslv.h>
#include <openssl/quic.h>
#include <openssl/ssl.h>
#include <openssl/x509.h>

/* 1 ms apart: QUIC's timers run on the clock. */
#define HANDSHAKE_ROUNDS 5000
#define CLIENT_PORT 4080
#define SERVER_PORT 8040

static const unsigned char alpn[] = { 9, 'c', 'r', 'o', 's', 's', 'b', 'i', 'n', 'd' };

/* A self-signed P-256 certificate for localhost. */
static int make_cert(EVP_PKEY **key, X509 **cert)
{
    X509_NAME *name = X509_NAME_new();
    int ok;

    *key = EVP_PKEY_Q_keygen(NULL, NULL, "EC", "P-256");
    *cert = X509_new();
    ok = name != NULL && *key != NULL && *cert != NULL
        && X509_set_version(*cert, X509_VERSION_3)
        && ASN1_INTEGER_set(X509_get_serialNumber(*cert), 1)
        && X509_gmtime_adj(X509_getm_notBefore(*cert), 0) != NULL
        && X509_gmtime_adj(X509_getm_notAfter(*cert), 3600) != NULL
        && X509_set_pubkey(*cert, *key)
        && X509_NAME_add_entry_by_txt(name, "CN", MBSTRING_ASC, (const unsigned char *)"localhost", -1, -1, 0)
        && X509_set_subject_name(*cert, name)
        && X509_set_issuer_name(*cert, name)
        && X509_sign(*cert, *key, EVP_sha256()) > 0;
    X509_NAME_free(name);
    return ok;
}

static SSL_CTX *server_ctx(const SSL_METHOD *method, EVP_PKEY *key, X509 *cert)
{
    SSL_CTX *ctx = SSL_CTX_new(method);

    if (ctx != NULL && SSL_CTX_use_certificate(ctx, cert) && SSL_CTX_use_PrivateKey(ctx, key))
        return ctx;
    SSL_CTX_free(ctx);
    return NULL;
}

/* DTLS: a client and a server object joined by a pair of in-memory datagram BIOs. */
static int dtls_handshake(EVP_PKEY *key, X509 *cert, char *version, size_t size)
{
    SSL_CTX *cctx = SSL_CTX_new(DTLS_client_method());
    SSL_CTX *sctx = server_ctx(DTLS_server_method(), key, cert);
    SSL *client = NULL, *server = NULL;
    BIO *cbio = NULL, *sbio = NULL;
    int cdone = 0, sdone = 0;

    if (cctx != NULL && sctx != NULL && BIO_new_bio_dgram_pair(&cbio, 0, &sbio, 0)
        && (client = SSL_new(cctx)) != NULL && (server = SSL_new(sctx)) != NULL) {
        SSL_set_bio(client, cbio, cbio);
        SSL_set_bio(server, sbio, sbio);
        cbio = sbio = NULL;
        SSL_set_connect_state(client);
        SSL_set_accept_state(server);
        for (int i = 0; i < HANDSHAKE_ROUNDS && !(cdone && sdone); i += 1) {
            cdone = cdone || SSL_do_handshake(client) == 1;
            sdone = sdone || SSL_do_handshake(server) == 1;
        }
        if (cdone && sdone)
            snprintf(version, size, "%s", SSL_get_version(client));
    }
    BIO_free(cbio);
    BIO_free(sbio);
    SSL_free(client);
    SSL_free(server);
    SSL_CTX_free(cctx);
    SSL_CTX_free(sctx);
    return cdone && sdone;
}

static int loopback(BIO_ADDR *addr, unsigned short port)
{
    struct in_addr ina;

    ina.s_addr = htonl(INADDR_LOOPBACK);
    return BIO_ADDR_rawmake(addr, AF_INET, &ina, sizeof(ina), htons(port));
}

/* QUIC wants addressed datagrams: each end of the pair gets a loopback address of its own. An end can turn
 * local addresses on only once its peer has declared its caps, so both declare them first. */
static int address_pair(BIO *client, BIO *server)
{
    const uint32_t caps = BIO_DGRAM_CAP_HANDLES_DST_ADDR | BIO_DGRAM_CAP_HANDLES_SRC_ADDR
        | BIO_DGRAM_CAP_PROVIDES_DST_ADDR | BIO_DGRAM_CAP_PROVIDES_SRC_ADDR;
    BIO *ends[] = { client, server };
    const unsigned short ports[] = { CLIENT_PORT, SERVER_PORT };

    for (int i = 0; i < 2; i += 1) {
        BIO_ADDR *addr = BIO_ADDR_new();

        if (addr == NULL || !loopback(addr, ports[i]) || !BIO_dgram_set_caps(ends[i], caps)
            || !BIO_dgram_set_mtu(ends[i], 1500) || BIO_dgram_set0_local_addr(ends[i], addr) != 1) {
            BIO_ADDR_free(addr);
            return 0;
        }
    }
    return BIO_dgram_set_local_addr_enable(client, 1) && BIO_dgram_set_local_addr_enable(server, 1);
}

static int select_alpn(SSL *ssl, const unsigned char **out, unsigned char *outlen,
                       const unsigned char *in, unsigned int inlen, void *arg)
{
    (void)ssl;
    (void)arg;
    return SSL_select_next_proto((unsigned char **)out, outlen, alpn, sizeof alpn, in, inlen)
            == OPENSSL_NPN_NEGOTIATED
        ? SSL_TLSEXT_ERR_OK
        : SSL_TLSEXT_ERR_ALERT_FATAL;
}

/* QUIC: a non-blocking client against a listener, joined by a pair of in-memory datagram BIOs. */
static int quic_handshake(EVP_PKEY *key, X509 *cert, char *version, size_t size)
{
    SSL_CTX *cctx = SSL_CTX_new(OSSL_QUIC_client_method());
    SSL_CTX *sctx = server_ctx(OSSL_QUIC_server_method(), key, cert);
    SSL *client = NULL, *listener = NULL, *conn = NULL;
    BIO *cbio = NULL, *sbio = NULL;
    BIO_ADDR *peer = BIO_ADDR_new();
    int done = 0;

    if (cctx == NULL || sctx == NULL || peer == NULL)
        goto end;
    SSL_CTX_set_alpn_select_cb(sctx, select_alpn, NULL);
    if (!BIO_new_bio_dgram_pair(&cbio, 1500, &sbio, 1500) || !address_pair(cbio, sbio)
        || (client = SSL_new(cctx)) == NULL || (listener = SSL_new_listener(sctx, 0)) == NULL)
        goto end;
    SSL_set_bio(client, cbio, cbio);
    SSL_set_bio(listener, sbio, sbio);
    cbio = sbio = NULL;
    if (SSL_set_alpn_protos(client, alpn, sizeof alpn) != 0 || !SSL_set_tlsext_host_name(client, "localhost")
        || !SSL_set_blocking_mode(client, 0) || !SSL_set_blocking_mode(listener, 0)
        || !loopback(peer, SERVER_PORT) || !SSL_set1_initial_peer_addr(client, peer) || !SSL_listen(listener))
        goto end;
    for (int i = 0; i < HANDSHAKE_ROUNDS && !(done && conn != NULL); i += 1) {
        done = done || SSL_connect(client) == 1;
        SSL_handle_events(listener);
        if (conn == NULL)
            conn = SSL_accept_connection(listener, SSL_ACCEPT_CONNECTION_NO_BLOCK);
        usleep(1000);
    }
    done = done && conn != NULL;
    if (done)
        snprintf(version, size, "%s", SSL_get_version(client));
end:
    BIO_ADDR_free(peer);
    BIO_free(cbio);
    BIO_free(sbio);
    SSL_free(conn);
    SSL_free(client);
    SSL_free(listener);
    SSL_CTX_free(cctx);
    SSL_CTX_free(sctx);
    return done;
}

int main(void) {
    static const char msg[] = "crossbind wasi e2e";
    static const char expected[] =
        "33dad34c52d46555f4f51f2d2750fb3501e35254a3828503774369dcaeab135c";
    unsigned char md[EVP_MAX_MD_SIZE];
    unsigned int len = 0;

    if (!EVP_Digest(msg, sizeof msg - 1, md, &len, EVP_sha256(), NULL)) {
        fprintf(stderr, "FAIL: EVP_Digest errored\n");
        return 1;
    }

    char hex[EVP_MAX_MD_SIZE * 2 + 1];
    for (unsigned int i = 0; i < len; i += 1) {
        sprintf(hex + i * 2, "%02x", md[i]);
    }
    if (len != 32 || strcmp(hex, expected) != 0) {
        fprintf(stderr, "FAIL: sha256 mismatch (%s)\n", hex);
        return 1;
    }

    EVP_PKEY *key = NULL;
    X509 *cert = NULL;
    char dtls[32] = "", quic[32] = "";
    if (!make_cert(&key, &cert)) {
        fprintf(stderr, "FAIL: no self-signed certificate\n");
        ERR_print_errors_fp(stderr);
        return 1;
    }
    if (!dtls_handshake(key, cert, dtls, sizeof dtls)) {
        fprintf(stderr, "FAIL: no DTLS handshake\n");
        ERR_print_errors_fp(stderr);
        return 1;
    }
    if (!quic_handshake(key, cert, quic, sizeof quic)) {
        fprintf(stderr, "FAIL: no QUIC handshake\n");
        ERR_print_errors_fp(stderr);
        return 1;
    }
    X509_free(cert);
    EVP_PKEY_free(key);

    printf("%s: PASS (sha256 ok; %s and %s handshakes)\n", OpenSSL_version(OPENSSL_VERSION), dtls, quic);
    return 0;
}
