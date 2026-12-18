const list = document.querySelector("#list");
const status = document.querySelector("#status");
const count = document.querySelector("#count");
const search = document.querySelector("#search");
const category = document.querySelector("#category");
const sort = document.querySelector("#sort");
const rating = document.querySelector("#rating");
let allProducts = null;
function renderProducts(items) {
  list.replaceChildren();
  if (!items.length) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "По вашему запросу ничего не найдено.";
    list.append(empty);
    return;
  }
  for (const item of items) {
    const card = document.createElement("article");
    card.className = "item";
    const badge = document.createElement("span");
    badge.className = "pill";
    badge.textContent = item.category;
    const title = document.createElement("h3");
    title.textContent = item.name;
    const price = document.createElement("div");
    price.className = "price";
    price.textContent =
      new Intl.NumberFormat("ru-RU").format(item.price) + " ₽";
    const rating = document.createElement("p");
    rating.textContent = "Рейтинг: " + item.rating.toFixed(1);
    card.append(badge, title, price, rating);
    list.append(card);
  }
}
function applyFilters() {
  if (allProducts === null) return;
  // TODO 1: получите строку поиска (без пробелов по краям, в нижнем регистре).
  const query = search.value.trim().toLocaleLowerCase("ru-RU");
  // TODO 2: создайте копию allProducts и отфильтруйте по названию.
  let visible = allProducts.filter((item) =>
    typeof item.name === "string" && item.name.toLocaleLowerCase("ru-RU").includes(query)
  );
  // TODO 3: примените фильтр категории, если выбран не 'all'.
  if (category.value !== "all") {
    visible = visible.filter((item) => item.category === category.value);
  }
  if (rating.checked) {
    visible = visible.filter((item) => item.rating >= 4.7);
  }
  // TODO 4: отсортируйте копию по выбранному режиму (цена ↑/↓, название).
  if (sort.value === "price-asc") {
    visible.sort((a, b) => a.price - b.price);
  } else if (sort.value === "price-desc") {
    visible.sort((a, b) => b.price - a.price);
  } else if (sort.value === "name") {
    visible.sort((a, b) => a.name.localeCompare(b.name, "ru"));
  }
  // TODO 5: вызовите renderProducts и обновите count.
  renderProducts(visible);
  count.textContent = visible.length;
}
async function loadProducts() {
  try {
    const response = await fetch("/api/products");
    if (!response.ok) throw new Error("HTTP " + response.status);
    const data = await response.json();
    if (!Array.isArray(data.items)) throw new Error("Сервер не вернул список товаров.");
    allProducts = data.items;
    status.textContent = "Каталог получен с сервера.";
    // TODO 6: вызовите applyFilters после получения данных.
    applyFilters();
  } catch (error) {
    allProducts = null;
    count.textContent = "0";
    list.replaceChildren();
    status.textContent = "Не удалось загрузить каталог: " + error.message;
    status.classList.add("error");
  }
}
// TODO 7: подпишитесь на input у search и change у category и sort.
search.addEventListener("input", applyFilters);
category.addEventListener("change", applyFilters);
sort.addEventListener("change", applyFilters);
rating.addEventListener("change", applyFilters);
loadProducts();
