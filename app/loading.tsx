export function LoadingBlock({ label = 'Decrypting case file' }: { label?: string }) {
  return (
    <div role="status" className="flex flex-col items-center justify-center gap-3 rounded-lg border border-white/[0.06] bg-ink-850/60 py-16">
      <span className="h-1.5 w-24 overflow-hidden rounded-full bg-ink-600">
        <span className="block h-full w-1/2 rounded-full bg-blood-500 animate-pulse-slow" />
      </span>
      <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-mist-600">{label}...</p>
    </div>
  );
}

export function ErrorBlock({ message }: { message: string }) {
  return (
    <div role="alert" className="rounded-lg border border-blood-700/50 bg-blood-800/10 p-6 text-center">
      <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-blood-400">{message}</p>
    </div>
  );
}
export default function Loading() {
  return <LoadingBlock />;
}
