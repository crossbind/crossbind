// The zstd demo apps (src/apps/zstd.jsx) in Japanese, keyed by the English.
export default {
    file: 'ファイル',
    directory: 'ディレクトリ',
    symlink: 'シンボリックリンク',
    hardlink: 'ハードリンク',
    other: 'その他',
    'Per-record compressed sizes': 'レコードごとの圧縮後サイズ',
    'The first {count} held-out records: raw size (outline), zstd alone (grey), zstd with the dictionary (green).':
        '学習に使っていない最初の {count} 件のレコード：元のサイズ（輪郭）、zstd のみ（灰色）、辞書付きの zstd（緑）。',
    'A single JSON record barely compresses: there is too little of it to learn from. Train a dictionary on a thousand records and every new record compresses about four times further. The training runs here, in this tab; none of the JavaScript zstd packages we checked can train one.':
        'JSON のレコード 1 件だけではほとんど圧縮できません。学習するにはデータが少なすぎるからです。1,000 件のレコードで辞書を学習させると、新しいレコードはどれも約 4 倍よく圧縮されます。学習はここ、このタブの中で行います。確認した JavaScript の zstd パッケージには、辞書を学習できるものはありませんでした。',
    'TRAIN ON': '学習データ',
    DICTIONARY: '辞書',
    LEVEL: 'レベル',
    'Drop the content size and dictionary ID from each frame': '各フレームからコンテンツサイズと辞書 ID を省く',
    'Train and compress': '学習して圧縮',
    "The records look like a public API's user objects and are generated in the module, so the numbers are the same on every machine.":
        'レコードは公開 API のユーザーオブジェクトに似せたもので、モジュールの中で生成するので、数値はどのマシンでも同じです。',
    'smaller, with the dictionary': '小さく（辞書付き）',
    'smaller, zstd alone': '小さく（zstd のみ）',
    '{count} record, raw': '{count} 件のレコード（未圧縮）',
    '{count} records, raw': '{count} 件のレコード（未圧縮）',
    'zstd, one frame per record': 'zstd、レコードごとに 1 フレーム',
    'zstd + the {size}-byte dictionary': 'zstd + {size} バイトの辞書',
    'WHAT THE TRAINER KEPT': '学習器が残したもの',
    'Download the .zdict': '.zdict をダウンロード',
    'Works with `zstd -D` and every zstd binding.': '`zstd -D` やすべての zstd バインディングで使えます。',
    'dictionary ID {id}': '辞書 ID {id}',
    'trained in {ms} ms': '{ms} ms で学習',
    'every record decoded back byte for byte': 'すべてのレコードをバイト単位で元どおりにデコード',
    'ROUND TRIP FAILED': '往復の検証に失敗',
    'Train a dictionary to compare zstd with and without it, record by record.':
        '辞書を学習させると、辞書の有無による zstd の違いをレコードごとに比較できます。',
    'Version two of a 1 MB dataset changes a few numbers and adds twenty records. zstd compresses it with version one as its dictionary, and the page wraps the result in RFC 9842 dcz framing: the Compression Dictionary Transport format Chrome decodes natively over HTTP.':
        '1 MB のデータセットのバージョン 2 では、いくつかの数値が変わり、20 件のレコードが加わります。zstd はバージョン 1 を辞書としてそれを圧縮し、ページは結果を RFC 9842 の dcz 形式で包みます。これは、Chrome が HTTP でネイティブにデコードする Compression Dictionary Transport の形式です。',
    '{value} (fast)': '{value}（高速）',
    '{value} (smallest)': '{value}（最小）',
    'Long-distance matching': '長距離マッチング',
    'Build the update': '更新データを作成',
    'Both versions are generated in the module: v1 is 2,000 records, and v2 raises every fiftieth follower count and appends 20 records.':
        'どちらのバージョンもモジュールの中で生成します。v1 は 2,000 件のレコードで、v2 は 50 件ごとにフォロワー数を増やし、20 件のレコードを追加します。',
    'to ship {size} B of v2': '{size} B の v2 を配信するのに必要',
    'smaller than zstd alone': 'zstd のみより小さい',
    "v2 with this browser's gzip": 'このブラウザーの gzip で圧縮した v2',
    'v2 with zstd -{level}': 'zstd -{level} で圧縮した v2',
    'v2 with zstd -{level}, v1 as the dictionary': 'v1 を辞書に、zstd -{level} で圧縮した v2',
    'dcz = 40-byte header (v1 sha-256 {sha}…) + {size}-byte zstd frame':
        'dcz = 40 バイトのヘッダー（v1 の sha-256 {sha}…）+ {size} バイトの zstd フレーム',
    'decoded back to v2 byte for byte': 'バイト単位で v2 に元どおりデコード',
    'VERIFY FAILED': '検証に失敗',
    'Build the update to compare gzip, zstd, and zstd with the previous version as its dictionary.':
        '更新データを作成すると、gzip、zstd、前のバージョンを辞書にした zstd を比較できます。',
    'Open a Linux package, a backup or a dataset archive and list what is inside. zstd streams the file in 128 KB steps while the tar headers are read as they pass, so nothing is unpacked, and windows up to 1 GiB decode, far past the 32 MB that fzstd, the popular pure-JavaScript decoder, supports.':
        'Linux のパッケージ、バックアップ、データセットのアーカイブを開いて、中身を一覧表示します。zstd はファイルを 128 KB ずつストリーミングで処理し、その間に通過する tar のヘッダーを読むので、何も展開せずに済みます。また、最大 1 GiB のウィンドウをデコードでき、人気のある純粋な JavaScript のデコーダー fzstd が対応する 32 MB をはるかに超えます。',
    'Open your own .zst': '手元の .zst を開く',
    "The sample is a three-file .tar.zst the module writes itself. Your own file stays in this tab: it is mounted into the module's in-memory filesystem, never uploaded.":
        'サンプルは、モジュール自身が書き出す 3 ファイルの .tar.zst です。手元のファイルはこのタブの中にとどまります。モジュールのメモリ上のファイルシステムにマウントされ、アップロードされることはありません。',
    window: 'ウィンドウ',
    'not stored': '保存なし',
    'content size': 'コンテンツサイズ',
    checksum: 'チェックサム',
    plain: 'プレーン',
    'files inside': '中のファイル',
    'not a tar archive': 'tar アーカイブではありません',
    'Show the first 2 KB': '最初の 2 KB を表示',
    'FIRST 2 KB OF {name}': '{name} の最初の 2 KB',
    'FIRST 2 KB': '最初の 2 KB',
    '{size} B decoded in a stream': 'ストリームで {size} B をデコード',
    'Open the sample, or a .zst or .tar.zst of your own, to see its frame header and what is inside.':
        'サンプルか手元の .zst や .tar.zst を開くと、フレームヘッダーと中身を表示します。',
};
