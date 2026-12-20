// What the playground service answers with (tooling/cloud-contracts/playground.js) and what its compiler says of a project it
// will not take (tooling/playground/compiler/validate.js), in Turkish, keyed by the English they send. A message that names
// a number stays English.
export default {
    'Send JSON.': 'JSON gönderin.',
    'The body is not JSON.': 'İstek gövdesi JSON değil.',
    'The compiler is restarting; try again in a moment.': 'Derleyici yeniden başlıyor; birazdan yeniden deneyin.',
    'The compiler is busy; try again in a moment.': 'Derleyici meşgul; birazdan yeniden deneyin.',
    'The compiler failed; try again later.': 'Derleyici başarısız oldu; daha sonra yeniden deneyin.',
    'The playground has run out of compiles for today; it opens again tomorrow.':
        'Deneme alanının bugünkü derlemeleri bitti; yarın yeniden açılıyor.',
    'The playground is paused; the examples on this page still run.':
        'Deneme alanı duraklatıldı; bu sayfadaki örnekler yine de çalışır.',
    'Compiles are accepted from the playground page only.': 'Derlemeler yalnızca deneme alanı sayfasından kabul edilir.',
    'This account was deleted; sign in again to make a new one.':
        'Bu hesap silindi; yeni bir hesap açmak için yeniden oturum açın.',
    'This account or network may not compile here.': 'Bu hesap ya da ağ burada derleme yapamaz.',
    'This account was signed out everywhere; sign in again.':
        'Bu hesabın oturumu her yerde kapatıldı; yeniden oturum açın.',
    'The browser check did not pass; reload the page and try again.':
        'Tarayıcı denetimi geçilemedi; sayfayı yenileyip yeniden deneyin.',
    'Sign out from the playground page.': 'Oturumu deneme alanı sayfasından kapatın.',
    'crossbind cloud answers over https alone.': 'crossbind cloud yalnızca https üzerinden yanıt verir.',
    'Too many requests from this network; try again in a minute.':
        'Bu ağdan çok fazla istek geldi; bir dakika sonra yeniden deneyin.',
    'Not found.': 'Bulunamadı.',
    'Send {"files": {"main.js": "...", "native/<name>.h": "..."}, "packages": ["..."]}.':
        '{"files": {"main.js": "...", "native/<name>.h": "..."}, "packages": ["..."]} gönderin.',
    'Each file must be text.': 'Her dosya metin olmalı.',
    'Send "packages" as a list of package ids.': '"packages" alanını paket kimliklerinin listesi olarak gönderin.',
    'Send {"files": {...}, "packages": [...]} and nothing else.':
        'Yalnızca {"files": {...}, "packages": [...]} gönderin.',
    'Nothing to bind: add a header or a Rust file under native/, or a package main.js imports.':
        "JavaScript'e açılacak bir şey yok: native/ altına bir başlık dosyası ya da Rust dosyası ekleyin veya main.js'in içe aktardığı bir paket ekleyin.",
};
