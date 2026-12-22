// Header, footer y reseñas compartidos por todas las páginas

const body = document.body;

//// Header
const root = body.dataset.root; // inicio del url -> "./" o "../"
const logo = `<a href="${root}index.html"><picture>
                <source media="(min-width: 768px)" srcset="${root}asset/img/logo/hospia-big-dark.png">
                <img src="${root}asset/img/logo/hospia-small-dark.png" alt="Hospia" class="size-14 md:size-20">
              </picture></a>`;

const link = "py-3 hover:text-wisteria";
const button =
  "rounded-full border border-purple px-6 py-2 cursor-pointer hover:opacity-80";

const header = document.createElement("header");
header.className =
  "sticky top-0 z-20 border-b border-purple/50 bg-dark text-light flex items-center justify-between px-5 py-3 md:justify-center md:gap-8";

header.innerHTML = `
    ${logo}
    <button id="menu-button" class="text-4xl text-purple md:hidden"><i class="ph-light ph-list"></i></button>
    <nav id="menu" class="absolute top-full right-3 hidden w-60 flex-col rounded-2xl border border-purple bg-dark p-5 md:static md:contents">
      <div class="flex flex-col divide-y divide-wisteria/30 md:flex-row md:gap-8 md:divide-y-0">
        <a class="${link}" href="${root}index.html">Home</a>
        <a class="${link}" href="${root}index.html#destinos">Destinations</a>
        <a class="${link}" href="#footer">About us</a>
      </div>
      <div class="mt-4 flex flex-col gap-3 md:mt-0 md:flex-row">
        <button class="${button}">Log in</button>
        <button class="${button} bg-purple text-dark">Sign up</button>
      </div>
    </nav>
  `;

body.before(header);

//// Footer
const social = ["x", "instagram", "youtube", "linkedin"]
  .map(
    (n) =>
      `<a href="https://www.${n}.com" class="hover:text-light"><i class="ph-light ph-${n}-logo"></i></a>`,
  )
  .join("");

document.querySelector("footer").innerHTML = `
  <div class="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-10 md:flex-row md:justify-between">
    ${logo}
    <nav class="flex flex-col gap-2"><p class="text-wisteria">Términos generales y configuración</p>
      <a href="#">Términos y condiciones</a><a href="#">Privacidad</a><a href="#">Cookies</a></nav>
    <div class="flex gap-4 text-3xl text-wisteria">${social}</div>
  </div>
  <p class="pb-5 text-center font-alt text-sm">&copy; 2026 Hospia · 2º DAW DIW</p>`;

//// Reseñas
const stars = '<i class="ph-light ph-star"></i>'.repeat(5);
document.getElementById("reviews").innerHTML = ["Menorca", "Granada", "Sevilla"]
  .map(
    (place) => `<article class="rounded-2xl border border-wisteria/30 p-5">
    <div class="flex gap-1 text-wisteria" aria-label="5 de 5">${stars}</div>
    <blockquote class="my-4">“La mejor página del mundo”</blockquote>
    <div class="flex items-center gap-3">
      <img src="${root}asset/img/pfp.jpg" alt="" class="size-12 rounded-full object-cover">
      <p class="font-alt">Nombre<span class="block text-sm text-wisteria">Estancia en ${place}</span></p>
    </div></article>`,
  )
  .join("");

//// Menu
const menu = document.getElementById("menu");
const menuButton = document.getElementById("menu-button");

menuButton.addEventListener("click", () => {
  const open = menu.classList.toggle("flex");
  menu.classList.toggle("hidden", !open);
  menuButton.setAttribute("aria-expanded", open);
  menuButton.firstElementChild.classList.toggle("ph-x", open);
  menuButton.firstElementChild.classList.toggle("ph-list", !open);
});
