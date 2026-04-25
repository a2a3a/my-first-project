const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_MB = 12;

export function validateImageFile(file: File) {
  if (!ALLOWED_TYPES.includes(file.type)) {
    return "仅支持 jpg/png/webp 格式";
  }
  if (file.size > MAX_MB * 1024 * 1024) {
    return `图片不能超过 ${MAX_MB}MB`;
  }
  return null;
}
