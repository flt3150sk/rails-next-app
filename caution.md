# 注意事項

## Cookie認証の問題について

### 問題の概要

Next.jsのServer Actionsを使用してRails APIにログインリクエストを送信する場合、RailsがSet-Cookieヘッダーで返すCookieがブラウザに自動的に設定されないという問題が発生します。

### なぜこの問題が起きるのか

#### 1. Server Actionsの実行場所

Next.jsのServer Actionsはサーバーサイドで実行されるため、以下のような通信フローになります:

```
ブラウザ → Next.jsサーバー → Rails API
ブラウザ ← Next.jsサーバー ← Rails API
```

fetchによるHTTPリクエストはNext.jsサーバーからRails APIへのサーバー間通信となります。

#### 2. Cookieの伝播経路

- Rails APIはSet-Cookieヘッダーを返しますが、これはNext.jsサーバーに対して送信されます
- ブラウザは直接Rails APIと通信していないため、ブラウザのCookie Jarには何も保存されません
- credentials: 'include'オプションを指定しても、これはNext.jsサーバー→Rails API間の通信にのみ適用されます

#### 3. 通常のクライアントサイドfetchとの違い

もしuse clientを使ってクライアントコンポーネントで直接fetchした場合:

```
ブラウザ → Rails API（直接通信）
ブラウザ ← Rails API（Set-Cookieがブラウザに届く）
```

この場合、ブラウザが直接Rails APIと通信するため、Set-CookieヘッダーがブラウザのCookie Jarに自動的に保存されます。

### 実装した解決策

app/login/page.tsx:20-36で以下の対処を行っています:

```typescript
// RailsからのSet-Cookieヘッダーを取得
const setCookie = response.headers.get('set-cookie');

if (setCookie) {
  // Cookieをパースして設定
  const cookieStore = await cookies();
  const cookieParts = setCookie.split(';')[0].split('=');
  const cookieName = cookieParts[0];
  const cookieValue = cookieParts[1];

  cookieStore.set(cookieName, cookieValue, {
    httpOnly: true,
    secure: false,
    sameSite: 'lax',
    path: '/',
  });
}
```

Next.jsのcookies()ヘルパーを使用して、RailsからのSet-Cookieヘッダーを手動でパースし、Next.jsサーバー側でブラウザに返すCookieとして明示的に設定しています。

### 今後の実装における注意点

#### 認証が必要なAPIリクエスト

今後、ログイン後に認証が必要なRails APIエンドポイント（例: /companies/:id/follow）を呼び出す際は、以下の対応が必要です:

1. Server ComponentまたはServer Actionから呼び出す場合:
   ```typescript
   import { cookies } from 'next/headers';

   const cookieStore = await cookies();
   const sessionCookie = cookieStore.get('_rails_next_app_session');

   const response = await fetch('http://localhost:3000/companies/1/follow', {
     method: 'GET',
     headers: {
       'Cookie': `${sessionCookie?.name}=${sessionCookie?.value}`
     }
   });
   ```

2. なぜこれが必要か:
   - ブラウザ → Next.jsサーバー間のCookieは自動で送信される
   - しかし、Next.jsサーバー → Rails API間の通信では、明示的にCookieヘッダーを設定しないと認証情報が送られない

### アーキテクチャ上のトレードオフ

#### 現在の実装（Server Actions + 手動Cookie設定）

メリット:
- Server Componentsのみで実装できる（JavaScriptバンドルサイズが小さい）
- PPR（Partial Prerendering）の恩恵を最大限受けられる

デメリット:
- 認証APIリクエストのたびに手動でCookieを取得・設定する必要がある
- 実装が複雑になる

### まとめ

この問題はServer Actionsがサーバーサイドで実行されることに起因する、アーキテクチャ上の必然的な課題です。Server Componentsの利点を享受しながら外部APIと認証連携する場合、手動でのCookie管理が必要になります。
