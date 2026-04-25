import { NextResponse } from "next/server";
import { restoreImageWithAI } from "@/lib/openai";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("image");

    if (!file || !(file instanceof File)) {
      return NextResponse.json({ error: "请上传图片文件" }, { status: 400 });
    }

    const { restoredImageUrl, usedMock, reason } = await restoreImageWithAI(file);
    return NextResponse.json({ restoredImageUrl, usedMock, reason });
  } catch (error) {
    return NextResponse.json(
      { error: "修复失败", detail: error instanceof Error ? error.message : String(error) },
      { status: 500 }
    );
  }
}
