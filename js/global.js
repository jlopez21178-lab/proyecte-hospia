
// Crear el mismo  header y footer en todas las paginas

// Saber en que posicion estamos para poner el root correcto
const root = document.querySelector("body").getAttribute("root");

// Crear el header
const header = document.querySelector("header");
header.className = "site-header";

const logo = document.createElement("a");
logo.href = root + "index.html";
logo.className = "md:order-2";
logo.innerHTML = `<picture>
                    <source media="(min-width: 768px)" srcset="${root}asset/img/logo/hospia-big-dark.png">
                    <img class="size-14 md:size-24" src="${root}asset/img/logo/hospia-small-dark.png" alt="Hospia, inicio">
                  </picture>`;

// Boton de menu
const menuButton = document.createElement("button");
menuButton.id = "menu-button";
menuButton.className = "cursor-pointer text-4xl text-purple md:hidden";
menuButton.innerHTML = `<i class="ph-light ph-list"></i>`;

// Contenedor con links y login/signup
const nav = document.createElement("nav");
nav.id = "menu";
nav.className = "menu hidden md:contents";

const linkList = document.createElement("ul");
linkList.className = "menu-links";
linkList.innerHTML = `<li><a class="nav-link" href="${root}index.html">Home</a></li>
                      <li><a class="nav-link" href="${root}index.html#destinos">Destinations</a></li>
                      <li><a class="nav-link" href="#">About us</a></li>`;

const buttonContainer = document.createElement("div");
buttonContainer.className = "flex flex-col gap-3 md:order-3 md:flex-row md:justify-self-end";
buttonContainer.innerHTML = `<button class="btn btn-outline">Log in</button>
                              <button class="btn btn-fill">Sign up</button>`;

nav.append(linkList, buttonContainer);
header.append(logo, menuButton, nav);

// Crear el footer
const footer = document.querySelector("footer");
footer.className = "grid grid-cols-2 items-start gap-8 border-t border-purple/40 p-6 md:grid-cols-[1fr_auto_1fr] md:px-10";

const footerLogo = document.createElement("a");
footerLogo.href = root + "index.html";
footerLogo.innerHTML = `<img class="size-14" src="${root}asset/img/logo/hospia-small-dark.png" alt="Hospia, inicio">`;

const footerLinks = document.createElement("section");
footerLinks.className = "col-span-2 row-start-2 flex flex-col gap-6 md:col-span-1 md:col-start-2 md:row-start-1 md:flex-row md:gap-16";
footerLinks.innerHTML = `<article>
                          <h2 class="mb-2 font-semibold">Términos generales y configuración</h2>
                          <ul class="subtitle space-y-1 text-sm">
                            <li><a class="nav-link" href="#">Términos y condiciones</a></li>
                            <li><a class="nav-link" href="#">Privacidad</a></li>
                            <li><a class="nav-link" href="#">Cookies</a></li>
                          </ul>
                        </article>
                        <article>
                          <h2 class="mb-2 font-semibold">Hospia</h2>
                          <ul class="subtitle space-y-1 text-sm">
                            <li><a class="nav-link" href="#">Sobre nosotros</a></li>
                            <li><a class="nav-link" href="#">Contacto</a></li>
                          </ul>
                        </article>`;

const footerSocial = document.createElement("nav");
footerSocial.className = "flex gap-3 justify-self-end text-3xl text-wisteria";

["x", "instagram", "youtube", "linkedin"].forEach((social) => {
  footerSocial.innerHTML += `<a class="nav-link" href="https://www.${social}.com"><i class="ph-light ph-${social}-logo"></i></a>`;
});

const copyright = document.createElement("p");
copyright.className = "subtitle col-span-full text-center text-xs";
copyright.textContent = "&copy; 2027 2ºDAW DIW. Todos los derechos reservados";

footer.append(footerLogo, footerLinks, footerSocial, copyright);


// Agregar funcionalidad al menu
const menuBtn = document.getElementById("menu-button");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", () => {
  const cerrado = menu.classList.toggle("hidden");
  menuBtn.firstElementChild.classList.toggle("ph-list", cerrado);
  menuBtn.firstElementChild.classList.toggle("ph-x", !cerrado);
});
