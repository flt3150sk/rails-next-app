# Rails + Next.js (PPR) プロジェクト

## Rails API セットアップ

### 1. Dockerイメージのビルド
```bash
cd backend
docker-compose build
```

### 2. データベースの作成
```bash
docker-compose run --rm web rails db:create
docker-compose run --rm web rails db:migrate
docker-compose run --rm web rails db:seed
```

## Rails API 起動

```bash
cd backend
docker-compose up
```

Rails APIが `http://localhost:3000` で起動します。

### 停止
```bash
docker-compose down
```

## 開発コマンド

```bash
# Rails コンソール
docker-compose run --rm web rails console

# マイグレーション実行
docker-compose run --rm web rails db:migrate

# bundle install
docker-compose run --rm web bundle install
```

## Next.js セットアップ

### 開発

```bash
npm i
npm run dev
```

### 本番同等の確認

```bash
npm i
npm run build
npm run start
```
