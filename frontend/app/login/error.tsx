"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
  <div>
      <p>Error occurred: {error.message}</p>
      <button onClick={reset}>Try again</button>
    </div>
  );
}
