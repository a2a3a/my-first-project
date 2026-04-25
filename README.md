# AI 老照片修复 SaaS

一个可商业化 MVP：上传老照片，调用 AI 自动修复，展示 Before/After 对比，并预留免费/Pro 计费结构。

## 功能

- 上传图片（jpg/png/webp）
- `Start Restore` 调用 `/api/restore`
- Before / After 对比视图
- 免费用户水印预览 + Pro 下载权限逻辑
- OpenAI 服务层封装，可替换模型供应商

## 技术栈

- Next.js 14 + TypeScript
- TailwindCSS
- OpenAI Image API（`gpt-image-1`）

## 快速开始

1. 安装依赖

```bash
npm install
```

2. 配置环境变量

```bash
cp .env.example .env.local
```

在 `.env.local` 中填入：

```bash
OPENAI_API_KEY=你的key
```

3. 启动

```bash
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000)

## API

### `POST /api/restore`

- 入参：`multipart/form-data`，字段 `image`
- 出参：

```json
{
  "restoredImageUrl": "/restored/xxx.png",
  "usedMock": false
}
```

## 商业化结构

- `isProUser`：用于控制用户权限
- Free：带水印预览，不可下载高清
- Pro：无水印，可下载

## 说明

- 若未设置 `OPENAI_API_KEY`，后端会走 mock 流程（返回原图 URL），方便本地无 key 调试。
