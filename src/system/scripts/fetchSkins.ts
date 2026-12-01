import "dotenv/config";

const API = process.env.CS2CAP_BASE_URL;
const KEY = process.env.CS2CAP_API_KEY;

const url = `${API}/items?base_name=AK-47&limit=100`;
const res = await fetch(url, { headers: { Authorization: `Bearer ${KEY}` } });
console.log("Статус:", res.status);

const data = await res.json();
if (!res.ok) {
  console.log("Error CS2Cap:", data);
  process.exitCode = 1;
} else {
  console.log("Пришло записей:", data.items.length);
  console.log("Всего в каталоге:", data.pagination.total);
}
