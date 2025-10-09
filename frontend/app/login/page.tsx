import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';

// これが サーバーアクションと言われるやつです
async function login(formData: FormData) {
  'use server';

  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  const response = await fetch('http://localhost:3000/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
    body: JSON.stringify({ email, password }),
  });

  // これがRailsに分けると面倒と言っている、Rails Cookie を引き継ぐ処理
  if (response.ok) {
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

    redirect('/');
  } else {
    throw new Error('Login failed');
  }
}

export default function LoginPage() {
  return (
    <div>
      <h1>ログイン</h1>
      <form action={login}>
        <div style={{ marginBottom: '10px' }}>
          <label htmlFor="email">Email:</label>
          <br />
          <input
            type="email"
            id="email"
            name="email"
            required
            style={{ padding: '5px', width: '300px' }}
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label htmlFor="password">Password:</label>
          <br />
          <input
            type="password"
            id="password"
            name="password"
            required
            style={{ padding: '5px', width: '300px' }}
          />
        </div>
        <button type="submit" style={{ padding: '10px 20px', cursor: 'pointer' }}>
          ログイン
        </button>
      </form>
    </div>
  );
}
