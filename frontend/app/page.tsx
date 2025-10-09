import { Suspense } from 'react';
import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { cacheTag } from 'next/dist/server/use-cache/cache-tag';
import { HeartIcon } from './components/HeartIcon';
import { UnauthenticatedFollowButton } from './components/UnauthenticatedFollowButton';

interface Company {
  id: number;
  name: string;
  created_at: string;
  updated_at: string;
}

async function getCompanies(): Promise<Company[]> {
  // キャッシュを使いたい場合は、以下のようにする
  "use cache"
  cacheTag("companies");
  const response = await fetch('http://localhost:3000/companies');

  // ISRを使いたい場合は、以下のように `cacheLife('')` を追加で指定する
  // cacheLife('hours')

  // キャッシュしたくない場合は、"use cache" や `cacheTag` を削除し、Suspence で囲む

  if (!response.ok) {
    throw new Error('Failed to fetch companies');
  }

  return response.json();
}

// フォロー/アンフォローのServer Action
async function toggleFollow(formData: FormData) {
  'use server';

  const companyId = formData.get('companyId') as string;
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get('_rails_next_app_session');

  if (!sessionCookie) {
    throw new Error('ログインが必要です');
  }

  await fetch(`http://localhost:3000/companies/${companyId}/follow`, {
    method: 'POST',
    headers: {
      'Cookie': `${sessionCookie.name}=${sessionCookie.value}`
    }
  });

  // フォロー状態が変わったので、トップページを再レンダリングする
  revalidatePath('/');
}

// フォローボタンコンポーネント（cookies()を使うのでSuspenseで囲む必要がある）
async function FollowButton({ companyId }: { companyId: number }) {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get('_rails_next_app_session');

  if (!sessionCookie) return <UnauthenticatedFollowButton />;

  const response = await fetch(`http://localhost:3000/companies/${companyId}/follow`, {
    headers: {
      'Cookie': `${sessionCookie.name}=${sessionCookie.value}`
    },
  });

  if (!response.ok) return <UnauthenticatedFollowButton />;

  const { is_following: isFollowing } = await response.json();

  return (
    <form action={toggleFollow}>
      <input type="hidden" name="companyId" value={companyId} />
      <button
        type="submit"
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: '5px',
          display: 'flex',
          alignItems: 'center'
        }}
        title={isFollowing ? 'フォロー解除' : 'フォローする'}
      >
        <HeartIcon filled={isFollowing} />
      </button>
    </form>
  );
}

async function CompaniesList() {
  const companies = await getCompanies();

  return (
    <>
      <p>全{companies.length}件</p>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {companies.map((company) => (
          <li
            key={company.id}
            style={{
              padding: '15px',
              marginBottom: '10px',
              border: '1px solid #ddd',
              borderRadius: '5px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              height: '66px'
            }}
          >
            <div>
              <strong>{company.name}</strong>
              <span style={{ marginLeft: '10px', color: '#666', fontSize: '14px' }}>
                (ID: {company.id})
              </span>
            </div>
            <Suspense fallback={<div style={{ width: '24px', height: '38px' }}>...</div>}>
              <FollowButton companyId={company.id} />
            </Suspense>
          </li>
        ))}
      </ul>
    </>
  );
}

export default function Home() {
  return (
    <div style={{ padding: '0 20px' }}>
      <h2>企業一覧</h2>
      <CompaniesList />
    </div>
  );
}
