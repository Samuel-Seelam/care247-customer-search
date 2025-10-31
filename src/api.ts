export async function getCustomers(query: string = "") {
  const url = new URL("http://localhost:3001/customers");
  if (query) url.searchParams.set("q", query); // enables search
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch customers");
  return res.json();
}
