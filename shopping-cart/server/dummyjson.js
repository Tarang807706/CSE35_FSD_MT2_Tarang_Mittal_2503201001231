const BASE = 'https://dummyjson.com';

export async function getJson(path) {
  const res = await fetch(BASE + path, { signal: AbortSignal.timeout(10000) });
  if (!res.ok) {
    const err = new Error(res.status === 404 ? 'Product not found' : 'Product service failed');
    err.status = res.status === 404 ? 404 : 502;
    throw err;
  }
  return res.json();
}

// Route images through Express so the browser never calls dummyjson.
const proxied = (url) => '/api/images?path=' + encodeURIComponent(new URL(url).pathname);

export const clean = (p) => ({
  ...p,
  thumbnail: proxied(p.thumbnail),
  images: (p.images ?? []).map(proxied),
});
