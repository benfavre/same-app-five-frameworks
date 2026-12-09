import { observe, reactive } from "hydro-js/reactivity";

const counter = document.querySelector<HTMLButtonElement>("#counter")!;
const count = reactive(0);
observe(count, (value: number) => {
  counter.textContent = `Count: ${value}`;
});
counter.addEventListener("click", () => count((value: number) => value + 1));

const root = document.documentElement;
const initiallyDark = localStorage.getItem("theme") === "dark";
const dark = reactive(initiallyDark);
root.classList.toggle("dark", initiallyDark);
observe(dark, (value: boolean) => {
  root.classList.toggle("dark", value);
  localStorage.setItem("theme", value ? "dark" : "light");
});
document
  .querySelector<HTMLButtonElement>("#theme-toggle")!
  .addEventListener("click", () => dark((value: boolean) => !value));

const search = document.querySelector<HTMLInputElement>("#search")!;
const cards = Array.from(document.querySelectorAll<HTMLElement>("#grid .card"));
const query = reactive("");
observe(query, (value: string) => {
  for (const card of cards) card.hidden = !card.dataset.name!.includes(value);
});
function updateSearch() {
  query(search.value.toLowerCase());
}
search.addEventListener("input", updateSearch);
updateSearch();
