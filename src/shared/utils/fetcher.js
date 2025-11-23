export const fetcher = async (url, options = {}) => {
  const res = await fetch(url, options);
  if (!res.ok) throw new Error("API error");
  return res.json();
};
