# Rails + Next.js (PPR) プロジェクト タスクリスト

## 仕様概要

### バックエンド (Rails API)
- ポート: localhost:3000
- APIモード
- 認証機能はRailsで持ち、Cookieで Next.jsに引き渡す

#### エンドポイント
- `POST /login` - ログイン
- `DELETE /logout` - ログアウト
- `GET /companies` - 企業一覧
- `GET /companies/:id/follow` - 企業フォロー（認証必須）

#### データ
- User: 2件のシードデータ
- Company: 30件のシードデータ

### フロントエンド (Next.js)
- ポート: localhost:3001
- App Router + PPR (experimental)
- Server Componentのみ使用（use clientは使わない）
- トップページ: 認証してもしなくてもアクセス可能
