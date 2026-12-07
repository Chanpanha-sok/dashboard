export function getProductBaseUrl(): string {
  return process.env.DUMMY_BASE_URL?.trim() || "https://dummyjson.com";
}
