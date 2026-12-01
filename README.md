# G-End

虫よけグッズの設置場所と交換期限を、間取りマップと通知で管理するWebアプリです。

公開先: https://g-end.vercel.app/

## 主な機能

- ホームで使用中・期限切れの対策グッズを確認
- 間取りテンプレート、部屋、階の編集とグッズの配置
- 対策図鑑と地域設定
- Firebaseアカウント連携とデータ保存
- 虫のイラストを盾の表示へ切り替える設定
- PWAとWeb Pushによる通知関連の実装

Next.js、React、TypeScript、Firebase、Serwist、web-pushを利用します。

## ローカル開発

Node.js 20.9以上とnpmを用意し、リポジトリのルートで実行します。

```sh
npm ci
npm run dev
```

http://localhost:3000/ を開きます。終了は Ctrl+C です。必要な外部サービスの設定は以下を参照してください。

```sh
npm run lint
npm run build
npm start
```

`npm start` はビルド後に実行します。

## Firebase設定

リポジトリのルートの `.env.local` に、自分の開発用Firebaseプロジェクトの設定を保存します。現在のコードが参照する変数は以下です。

- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`

Firebase AuthenticationとFirestoreも必要です。画面で使う認証方式と、利用者ごとの読み書きを制限するFirestoreルールは、別途Firebase側で設定します。Firebaseの設定ファイル・ルール自体はこのリポジトリには同梱されていません。

間取り・地域・表示設定や未連携時の一部データはlocalStorageを利用し、連携時のグッズ等はFirestoreとやり取りします。ブラウザの保存領域を消すとローカル情報は失われます。

## 通知の設定

Web Push用に `NEXT_PUBLIC_VAPID_PUBLIC_KEY`（またはサーバー側の `VAPID_PUBLIC_KEY`）と `VAPID_PRIVATE_KEY` を参照します。公開鍵と秘密鍵は対になるものを使い、秘密鍵を公開用変数へ入れないでください。

未設定時の鍵生成・ローカルファイル保存の処理もありますが、本番の一時ファイル領域での永続性は保証できないため、通知を継続して使う環境では固定の鍵設定が必要です。ブラウザの通知許可やService Workerの動作条件にも依存します。

`vercel.json` には `/api/cron` を毎日00:00 UTCに呼ぶ設定があります。通知API・Cronの認可や配信設定を含め、本番の通知が届くことはREADME更新では検証していません。

## 主な構成

- `src/app/page.tsx`: ホーム
- `src/app/map/`: 配置マップ
- `src/app/encyclopedia/`: 対策図鑑
- `src/app/register/`: アカウント・地域・通知設定
- `src/hooks/usetraps.ts`: グッズ、部屋、階の状態管理
- `src/lib/firebase/`: Firebase設定と読み書き
- `src/lib/push-config.ts`: Web Push設定
- `src/app/api/push/`、`src/app/api/cron/`: 通知のAPI

`.env.local`、VAPID秘密鍵、個人の配置・購読情報をリポジトリへ追加しないでください。
