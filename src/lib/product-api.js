export function getProductBaseUrl() {
  return process.env.DUMMY_BASE_URL?.trim() || 'https://dummyjson.com';
}
