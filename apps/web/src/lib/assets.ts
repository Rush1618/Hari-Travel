const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';

export function withBasePath(src: string): string {
  if (!src || /^https?:\/\//i.test(src) || src.startsWith('data:')) {
    return src;
  }
  if (BASE_PATH && src.startsWith(`${BASE_PATH}/`)) {
    return src;
  }
  const normalized = src.startsWith('/') ? src : `/${src}`;
  return `${BASE_PATH}${normalized}`;
}
