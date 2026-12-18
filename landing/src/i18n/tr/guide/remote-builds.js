// The guide's "Remote builds" page (src/guide/pages/remote-builds.js) in Turkish, keyed by its English.
export default {
    'Remote builds': 'Uzak derlemeler',
    'Run toolchain commands on crossbind cloud or on a server you operate.':
        "Araç zinciri komutlarını crossbind cloud'da ya da kendi işlettiğiniz bir sunucuda çalıştırın.",
    'Run toolchain commands on crossbind cloud or on a server you operate. Crossbind cloud includes 60 build minutes a month per account. Select a runner in the environment or in [machine settings](/reference/cli/config/).':
        "Araç zinciri komutlarını crossbind cloud'da ya da kendi işlettiğiniz bir sunucuda çalıştırın. Crossbind cloud her hesap için ayda 60 derleme dakikası içerir. Çalıştırıcıyı (runner) bir ortam değişkeniyle ya da [makine ayarlarında](/reference/cli/config/) seçin.",
    'Where compilation runs': 'Derlemenin çalıştığı yer',
    'Docker runs container steps by default. macOS and iOS steps that use Xcode still run on your Mac. A runner changes where a tool runs and leaves the project’s outputs in the usual folder.':
        "Container adımlarını varsayılan olarak Docker çalıştırır. Xcode kullanan macOS ve iOS adımları yine Mac'inizde çalışır. Bir çalıştırıcı, aracın nerede çalıştığını değiştirir; projenin çıktılarını ise her zamanki klasörde bırakır.",
    'Crossbind cloud': 'Crossbind cloud',
    'Use `CROSSBIND_CLOUD_TOKEN` for a cloud token in CI. Keep it in the job’s secret settings.':
        "CI'da bulut belirteci için `CROSSBIND_CLOUD_TOKEN` kullanın. Belirteci job'ın secret'ları arasında saklayın.",
    'Your own server': 'Kendi sunucunuz',
    'Keep the token generated at startup. For a hosted service, [crossbind remote init](/reference/cli/runner/) writes deployment files. Set `CROSSBIND_REMOTE_URL` to the server address and `CROSSBIND_REMOTE_TOKEN` to its token. For several servers, supply comma-separated addresses and tokens in matching order. Give each server its own token.':
        'Sunucu başlarken üretilen belirteci saklayın. Barındırılan bir hizmet için [crossbind remote init](/reference/cli/runner/) dağıtım dosyalarını yazar. `CROSSBIND_REMOTE_URL` değerini sunucunun adresine, `CROSSBIND_REMOTE_TOKEN` değerini de onun belirtecine ayarlayın. Birden çok sunucu için adresleri ve belirteçleri aynı sırayla, virgülle ayırarak verin. Her sunucuya kendi belirtecini verin.',
    'Reuse a local container': "Yerel bir container'ı yeniden kullanın",
    '[docker-exec](/reference/cli/docker/) reuses a container in the workspace. Deleting it also interrupts any other projects currently using it.':
        "[docker-exec](/reference/cli/docker/) workspace'teki bir container'ı yeniden kullanır. Onu silmek, o sırada onu kullanan diğer projeleri de yarıda keser.",
    'What travels': 'Neler gönderilir',
    'A remote build sends the files needed by the step, including the packages it uses. Keep private keys outside the project and use a runner you trust.':
        'Uzak bir derleme, adımın ihtiyaç duyduğu dosyaları, kullandığı paketler de dahil olmak üzere gönderir. Özel anahtarları projenin dışında tutun ve güvendiğiniz bir çalıştırıcı kullanın.',
    'See [runner limits](/reference/cli/runner/#limits) for image versions, concurrency and file transfers.':
        'İmaj sürümleri, eşzamanlılık ve dosya aktarımları için [çalıştırıcı sınırlarına](/reference/cli/runner/#limits) bakın.',
};
