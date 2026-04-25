"use client";

type UploadBoxProps = {
  onFileChange: (file: File | null) => void;
  fileName?: string;
  disabled?: boolean;
};

export default function UploadBox({ onFileChange, fileName, disabled }: UploadBoxProps) {
  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">
      <h2 className="mb-3 text-lg font-semibold">1. 上传老照片</h2>
      <label className="inline-flex cursor-pointer items-center rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white hover:opacity-90">
        上传图片
        <input
          disabled={disabled}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="hidden"
          onChange={(e) => onFileChange(e.target.files?.[0] ?? null)}
        />
      </label>
      <p className="mt-3 text-sm text-slate-600">{fileName ? `已选择: ${fileName}` : "支持 jpg / png / webp"}</p>
    </div>
  );
}
