export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
export const TENANT_ID = process.env.NEXT_PUBLIC_TENANT_ID;

export function getTenantApiUrl(path = "") {
  if (!API_BASE_URL) {
    throw new Error("NEXT_PUBLIC_API_BASE_URL이 설정되지 않았습니다.");
  }

  if (!TENANT_ID) {
    throw new Error("NEXT_PUBLIC_TENANT_ID가 설정되지 않았습니다.");
  }

  const normalizedPath = path.startsWith("/") ? path : `/${path}`;

  return `${API_BASE_URL}/${TENANT_ID}${normalizedPath}`;
}
