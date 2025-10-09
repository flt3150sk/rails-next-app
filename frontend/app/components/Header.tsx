import { Suspense } from 'react';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import Link from 'next/link';

// これがServer Action
async function logout() {
  'use server';

  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get('_rails_next_app_session');

  if (sessionCookie) {
    // Rails APIにログアウトリクエストを送信
    await fetch('http://localhost:3000/logout', {
      method: 'DELETE',
      headers: {
        'Cookie': `${sessionCookie.name}=${sessionCookie.value}`
      }
    });

    // Next.js側のCookieも削除
    cookieStore.delete(sessionCookie.name);
  }

  redirect('/');
}

// このコンポーネントは cookies() を使うので、Suspenseでラップする必要がある
async function AuthNav() {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get('_rails_next_app_session');
  const isLoggedIn = !!sessionCookie;

  return (
    <nav>
      {isLoggedIn ? (
        <form action={logout}>
          <button type="submit" style={{ padding: '10px 20px', cursor: 'pointer' }}>
            ログアウト
          </button>
        </form>
      ) : (
        <Link href="/login" style={{ padding: '10px 20px', textDecoration: 'none', color: 'blue' }}>
          ログイン
        </Link>
      )}
    </nav>
  );
}

export default function Header() {
  return (
    <header style={{ padding: '20px', borderBottom: '1px solid #ccc', marginBottom: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ margin: 0 }}>Rails + Next.js App</h1>
        <Suspense fallback={<nav style={{ padding: '10px 20px', height: "38px" }}>...</nav>}>
          <AuthNav />
        </Suspense>
      </div>
    </header>
  );
}
