import { cacheLife } from 'next/dist/server/use-cache/cache-life';
import { cacheTag } from 'next/dist/server/use-cache/cache-tag';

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
              borderRadius: '5px'
            }}
          >
            <strong>{company.name}</strong>
            <span style={{ marginLeft: '10px', color: '#666', fontSize: '14px' }}>
              (ID: {company.id})
            </span>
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
