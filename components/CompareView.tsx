type CompareViewProps = {
  beforeUrl: string | null;
  afterUrl: string | null;
  loading: boolean;
  isProUser: boolean;
};

function Watermark() {
  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
      <span className="rotate-[-18deg] rounded bg-black/55 px-3 py-1 text-xs font-semibold text-white">
        FREE PREVIEW
      </span>
    </div>
  );
}

export default function CompareView({ beforeUrl, afterUrl, loading, isProUser }: CompareViewProps) {
  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold">3. Before / After 对比</h2>
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <p className="mb-2 text-sm font-medium text-slate-500">Before</p>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg border bg-slate-100">
            {beforeUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={beforeUrl} alt="before" className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-slate-500">等待上传图片</div>
            )}
          </div>
        </div>

        <div>
          <p className="mb-2 text-sm font-medium text-slate-500">After</p>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg border bg-slate-100">
            {loading ? (
              <div className="flex h-full items-center justify-center text-sm text-slate-600">
                AI processing...
              </div>
            ) : afterUrl ? (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={afterUrl} alt="after" className="h-full w-full object-cover" />
                {!isProUser && <Watermark />}
              </>
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-slate-500">
                点击 Start Restore 开始修复
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
