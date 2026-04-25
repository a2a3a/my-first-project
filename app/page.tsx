"use client";

import { useMemo, useState } from "react";
import CompareView from "@/components/CompareView";
import PricingGate from "@/components/PricingGate";
import UploadBox from "@/components/UploadBox";
import { validateImageFile } from "@/utils/fileUpload";

export default function HomePage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [beforeUrl, setBeforeUrl] = useState<string | null>(null);
  const [afterUrl, setAfterUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isProUser, setIsProUser] = useState(false); // 付费权限字段预留

  const canRestore = useMemo(() => !!selectedFile && !loading, [selectedFile, loading]);

  const handleFileChange = (file: File | null) => {
    setError(null);
    setAfterUrl(null);
    setSelectedFile(file);

    if (!file) {
      setBeforeUrl(null);
      return;
    }

    const err = validateImageFile(file);
    if (err) {
      setError(err);
      setSelectedFile(null);
      setBeforeUrl(null);
      return;
    }

    setBeforeUrl(URL.createObjectURL(file));
  };

  const handleRestore = async () => {
    if (!selectedFile) return;

    const form = new FormData();
    form.append("image", selectedFile);

    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/restore", {
        method: "POST",
        body: form
      });
      const data = (await res.json()) as {
        restoredImageUrl?: string;
        usedMock?: boolean;
        reason?: string;
        error?: string;
      };
      if (!res.ok || !data.restoredImageUrl) {
        throw new Error(data.error || "修复失败");
      }
      setAfterUrl(data.restoredImageUrl);
      if (data.usedMock) {
        setError(`当前返回的是原图（mock 回退）：${data.reason || "OpenAI request failed"}`);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "请求失败");
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async () => {
    if (!afterUrl) return;

    if (!isProUser) {
      setError("Free 用户仅可预览，升级 Pro 后可下载高清无水印版本。");
      return;
    }

    const response = await fetch(afterUrl);
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `restored-${Date.now()}.png`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="mx-auto max-w-5xl p-6 md:p-10">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">AI 老照片修复 SaaS</h1>
        <p className="mt-2 text-slate-600">上传旧照片，一键修复划痕、噪点与褪色问题。</p>
      </header>

      <div className="grid gap-4">
        <UploadBox
          onFileChange={handleFileChange}
          fileName={selectedFile?.name}
          disabled={loading}
        />

        <PricingGate isProUser={isProUser} onToggle={() => setIsProUser((v) => !v)} />

        <div className="rounded-xl border bg-white p-6 shadow-sm">
          <button
            type="button"
            onClick={handleRestore}
            disabled={!canRestore}
            className="rounded-lg bg-black px-4 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            Start Restore
          </button>
          {error && <p className="mt-3 text-sm text-rose-600">{error}</p>}
        </div>

        <CompareView beforeUrl={beforeUrl} afterUrl={afterUrl} loading={loading} isProUser={isProUser} />

        <div className="rounded-xl border bg-white p-6 shadow-sm">
          <h2 className="mb-3 text-lg font-semibold">4. 下载</h2>
          <button
            type="button"
            onClick={handleDownload}
            disabled={!afterUrl}
            className="rounded-lg border px-4 py-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-50"
          >
            下载修复结果（Pro）
          </button>
        </div>
      </div>
    </main>
  );
}
