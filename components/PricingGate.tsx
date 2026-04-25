type PricingGateProps = {
  isProUser: boolean;
  onToggle: () => void;
};

export default function PricingGate({ isProUser, onToggle }: PricingGateProps) {
  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">
      <h2 className="mb-3 text-lg font-semibold">2. 套餐状态（商业化结构）</h2>
      <p className="mb-4 text-sm text-slate-600">
        Free 用户仅低清预览 + 水印，Pro 用户可下载高清无水印。
      </p>
      <button
        type="button"
        onClick={onToggle}
        className="rounded-lg border px-4 py-2 text-sm font-medium hover:bg-slate-50"
      >
        当前: {isProUser ? "Pro" : "Free"}（点击切换）
      </button>
    </div>
  );
}
