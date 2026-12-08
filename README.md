# TomoMiru v0.1

複数人がスマホで同じ動画を同時に見るWebアプリです。

- 誰かが再生・一時停止・シークすると全員に反映されます
- 動画は YouTube（限定公開OK）または GitHub に置いた mp4 に対応しています
- 参加者の顔をワイプで表示します（映像のみで音声なし、最大10人程度）

## 1. Firebase の準備（無料のSparkプラン）

1. https://console.firebase.google.com で「プロジェクトを追加」します（Googleアナリティクスはオフで構いません）
2. 左メニュー「構築」→「Realtime Database」→「データベースを作成」
   - 場所：シンガポール（asia-southeast1）
   - 「テストモードで開始」を選びます
3. 「ルール」タブに次を貼り付けて「公開」します（テストモードは30日で切れるため）

```json
{
  "rules": {
    "rooms": {
      "$room": { ".read": true, ".write": true }
    }
  }
}
```

4. 歯車アイコン「プロジェクトの設定」→「マイアプリ」→「</>（ウェブ）」でアプリを登録します
5. 表示された `firebaseConfig` の中身を `config.js` に貼り付けます（`databaseURL` が入っているか確認してください）

## 2. GitHub Pages で公開

1. GitHub に `TomoMiru` リポジトリを作り、`index.html`・`config.js`・`README.md` をアップします
2. Settings → Pages → Branch を `main` / `(root)` にして保存します
3. 数分後に `https://TAKA4FURU.github.io/TomoMiru/` で開けます

## 3. 動画の指定

- **YouTube**：限定公開でアップして、そのURLを貼ります
- **GitHub**：リポジトリに `videos` フォルダを作って mp4 を置き、`videos/ファイル名.mp4` と入力します
  - 1ファイル100MB未満にしてください。H.264形式のmp4がiPhoneとAndroidの両方で確実に再生できます

## 使い方

1. 部屋を作る人：名前と動画URLを入れて「入室する」を押し、「招待」でリンクを送ります
2. 参加する人：リンクを開いて名前を入れ、「入室する」を押します
3. 全員、最初に1回「▶ 視聴を開始」をタップします（iPhoneの自動再生制限のため）

## 注意

- ワイプは参加者同士を直接つないでいます。一部の回線（会社のWi-Fiなど）ではワイプがつながらないことがあります。動画の同期はそれでも動きます
- 動画の音声は各自の端末から出ます
