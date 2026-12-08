// Edit PHONE and the opening hours if the business details change.
const PHONE = "919227248122"; // country code + number, no + or spaces
const OPEN_HOUR = 9.5, CLOSE_HOUR = 20.5;

const MENU = [
  {n:"Chocolate cakes",c:"cakes",d:"Rich chocolate cakes in different sizes."},
  {n:"Fruit and cream cakes",c:"cakes",d:"Light sponge with fresh cream and fruit."},
  {n:"Custom birthday cakes",c:"cakes",d:"Tell us the flavour, size and message. Order a day ahead."},
  {n:"Cake pastries",c:"pastries",d:"Single-slice pastries, good for takeaway."},
  {n:"Cheese and cream pastries",c:"pastries",d:"Soft, creamy and made fresh."},
  {n:"Cookies",c:"cookies",d:"Baked in small batches."},
  {n:"Breads and buns",c:"breads",d:"Ask what came out of the oven today."}
];

const grid = document.getElementById("grid");
function wa(text){ return "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(text); }
function render(f){
  grid.innerHTML = "";
  MENU.filter(m => f === "all" || m.c === f).forEach(m => {
    const li = document.createElement("li");
    li.innerHTML = '<h3></h3><p></p><div class="row"><b>Ask for price</b><button type="button">Order</button></div>';
    li.querySelector("h3").textContent = m.n;
    li.querySelector("p").textContent = m.d;
    li.querySelector("button").onclick = () => window.open(wa("Hi, I'd like to order: " + m.n), "_blank", "noopener");
    grid.appendChild(li);
  });
}
document.querySelectorAll(".filters button").forEach(b => b.onclick = () => {
  document.querySelectorAll(".filters button").forEach(x => x.classList.remove("on"));
  b.classList.add("on"); render(b.dataset.f);
});
render("all");

// Open / closed badge
const s = document.getElementById("status");
const now = new Date(), hh = now.getHours() + now.getMinutes() / 60;
const open = hh >= OPEN_HOUR && hh < CLOSE_HOUR;
s.className = "status " + (open ? "open" : "closed");
s.textContent = open ? "Open now, until 8:30 p.m." : "Closed now, opens at 9:30 a.m.";

// Mobile nav
const burger = document.getElementById("burger"), nav = document.getElementById("nav");
burger.onclick = () => { const o = nav.classList.toggle("open"); burger.setAttribute("aria-expanded", o); };
nav.querySelectorAll("a").forEach(a => a.onclick = () => { nav.classList.remove("open"); burger.setAttribute("aria-expanded", false); });

// Contact form -> WhatsApp
document.getElementById("form").addEventListener("submit", e => {
  e.preventDefault();
  const el = e.target.elements, err = document.getElementById("err");
  const name = el["name"].value.trim(), phone = el["phone"].value.trim(), msg = el["msg"].value.trim();
  if (!name || !msg) { err.textContent = "Please enter your name and what you'd like to order."; return; }
  if (!/^[+\d][\d\s-]{8,14}$/.test(phone)) { err.textContent = "Enter a valid phone number, for example 98765 43210."; return; }
  err.textContent = "";
  window.open(wa("Name: " + name + "\nPhone: " + phone + "\n" + msg), "_blank", "noopener");
});
