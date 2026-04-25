import OpenAI from "openai";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { OLD_PHOTO_RESTORE_PROMPT } from "./imagePrompt";

const client = process.env.OPENAI_API_KEY
  ? new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: process.env.OPENAI_BASE_URL || undefined,
      timeout: 120000
    })
  : null;

type RestoreResult = {
  restoredImageUrl: string;
  usedMock: boolean;
  reason?: string;
};

function randomName(prefix: string, ext: string) {
  return `${prefix}-${Date.now()}-${crypto.randomBytes(4).toString("hex")}.${ext}`;
}

export async function saveOriginalFile(file: File): Promise<string> {
  const ext = file.type.split("/")[1] || "png";
  const fileName = randomName("upload", ext);
  const uploadDir = path.join(process.cwd(), "public", "uploads");
  await mkdir(uploadDir, { recursive: true });

  const arrayBuffer = await file.arrayBuffer();
  await writeFile(path.join(uploadDir, fileName), Buffer.from(arrayBuffer));
  return `/uploads/${fileName}`;
}

export async function restoreImageWithAI(file: File): Promise<RestoreResult> {
  const originalUrl = await saveOriginalFile(file);

  if (!client) {
    // 无 key 时保持可运行，返回原图路径作为 mock 结果。
    return {
      restoredImageUrl: originalUrl,
      usedMock: true,
      reason: "OPENAI_API_KEY not configured"
    };
  }

  try {
    const bytes = await file.arrayBuffer();
    const blob = new Blob([bytes], { type: file.type || "image/png" });
    const image = new File([blob], file.name || "old-photo.png", {
      type: file.type || "image/png"
    });

    const result = await client.images.edit({
      model: "gpt-image-1",
      image,
      prompt: OLD_PHOTO_RESTORE_PROMPT,
      size: "1024x1024"
    });

    const base64 = result.data?.[0]?.b64_json;
    if (!base64) {
      throw new Error("OpenAI 未返回图像数据");
    }

    const restoredDir = path.join(process.cwd(), "public", "restored");
    await mkdir(restoredDir, { recursive: true });
    const outName = randomName("restored", "png");
    await writeFile(path.join(restoredDir, outName), Buffer.from(base64, "base64"));

    return {
      restoredImageUrl: `/restored/${outName}`,
      usedMock: false
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown OpenAI error";
    return {
      restoredImageUrl: originalUrl,
      usedMock: true,
      reason: message
    };
  }
}
