"use client";

import { HeartIcon } from "./HeartIcon";

// クライアントコンポーネントはファイルを分ける必要がある
export function UnauthenticatedFollowButton() {
  return (
    <button
        type="button"
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: '5px',
          display: 'flex',
          alignItems: 'center'
        }}
        title='ログインしてください'
        onClick={() => alert('ログインが必要です')}
      >
        <HeartIcon filled={false} />
      </button>
  )
}