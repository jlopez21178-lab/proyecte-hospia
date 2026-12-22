// Carruseles de la página principal
async function loadJson(file) {
  try {
    const response = await fetch(file);
    if (!response.ok) throw new Error(response.status);
    return await response.json();
  } catch (error) {
    console.error(error);
    return [];
  }
}

async function initCarrusel(id, file, template) {
  const carrusel = document.getElementById(id);
  const places = await loadJson(file);
  carrusel.innerHTML =
    places.map(template).join("") ||
    "<p>No se han podido cargar los lugares.</p>";
  carruselFunctions(carrusel);
}

const templatePlaces = (p) => `
  <a href="pages/room_info.html" class="relative flex aspect-4/3 w-4/5 shrink-0 snap-start items-end overflow-hidden rounded-2xl md:w-2/5 lg:aspect-video lg:w-[23.5%]">
    <img src="${p.img}" alt="" draggable="false" class="absolute inset-0 size-full object-cover">
    <span class="relative w-full bg-linear-to-t from-dark p-4 text-xl">${p.city}</span>
  </a>`;
const templateSpain = (p) => `
  <article class="w-4/5 shrink-0 snap-start md:w-[31.8%]">
    <img src="${p.img}" alt="" draggable="false" class="aspect-4/3 w-full rounded-2xl object-cover lg:aspect-5/4">
    <h3 class="mt-4 text-2xl">${p.ciudad}</h3>
    <p class="font-alt text-wisteria">${p.provincia}</p>
    <h4 class="mt-4 text-purple">Qué hay de interés</h4>
    <p>${p.interes}</p>
    <h4 class="mt-4 text-purple">Datos históricos</h4>
    <p>${p.historico}</p>
  </article>`;

initCarrusel("carrusel-places", "asset/json/places.json", templatePlaces);

initCarrusel("carrusel-spain", "asset/json/spain.json", templateSpain);

function carruselFunctions(carrusel) {
  let presionado = false;
  let inicioX;
  let scrollIzquierda;

  let velocidad = 0;
  let ultimoX = 0;
  let animacionId;

  // raton clica en el carrusel
  carrusel.addEventListener("mousedown", (e) => {
    presionado = true;
    carrusel.classList.add("cursor-grabbing", "select-none");

    // guardar la posicion inicial del click respecto al contenedor
    inicioX = e.pageX - carrusel.offsetLeft;
    // guardamos cuando scroll tenia ya el carrusel
    scrollIzquierda = carrusel.scrollLeft;
    ultimoX = e.pageX;

    // detener el deslizamiento previo por inercia
    cancelAnimationFrame(animacionId);
    velocidad = 0;
  });

  const soltarRaton = () => {
    if (!presionado) return;
    presionado = false;
    carrusel.classList.remove("cursor-grabbing", "select-none");
    aplicarInercia();
  };

  // funcion de desaceleracion
  function aplicarInercia() {
    // si la velocidad es casi 0 se detiene la animacion
    if (Math.abs(velocidad) < 0.5) return;

    // movemos el scroll segun la velocidad
    carrusel.scrollLeft -= velocidad;

    // aplicamos la friccion (reduce en un 5% la velocidad en cada fotograma);
    velocidad *= 0.95;

    // repetimos hasta que se detiene
    animacionId = requestAnimationFrame(aplicarInercia);
  }

  // raton deja de clicar en el carrusel
  carrusel.addEventListener("mouseup", soltarRaton);
  // raton abandona el carrusel
  carrusel.addEventListener("mouseleave", soltarRaton);

  // raton arrastra  el carrusel
  carrusel.addEventListener("mousemove", (e) => {
    if (!presionado) return;

    e.preventDefault();

    const x = e.pageX;
    const desplazamiento = (x - inicioX) * 1.2;

    // calcular que tan rapido se mueve el raton
    velocidad = e.pageX - ultimoX;
    ultimoX = e.pageX;

    // mover el carrusel en direccion opuesta al arrastre
    carrusel.scrollLeft = scrollIzquierda - desplazamiento;
  });
}
