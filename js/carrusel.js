// function para cargar json
async function loadJson(file) {
  try {
    const response = await fetch(file);
    if (!response.ok) throw new Error(response.status);
    return await response.json();
  } catch (error) {
    console.error(error);
    return null;
  }
}

// containers de los carruseles
const placesCarrusel = document.getElementById("carrusel-places");
const spainCarrusel = document.getElementById("carrusel-spain");

const featured = document.getElementById("featured-place");

initCarrusel();

async function initCarrusel() {
  const [places, spain] = await Promise.all([
    loadJson("asset/json/places.json"),
    loadJson("asset/json/spain.json"),
  ]);

  places?.forEach((place) => {
    const article = document.createElement("article");
    article.className = "relative aspect-4/3 w-4/5 shrink-0 snap-start overflow-hidden rounded-2xl md:w-96 lg:aspect-video lg:w-md";
    article.innerHTML = `
        <img class="size-full object-cover" src="${place.img}" alt="" draggable="false">
        <p class="absolute inset-x-0 bottom-0 bg-linear-to-t from-dark to-transparent p-4 pt-12 text-xl">${place.city}</p>
        `;
    placesCarrusel.appendChild(article);
  });


  spain?.forEach((place) => {
    const article = document.createElement("article");
    article.className = "card flex w-11/12 shrink-0 snap-start flex-col gap-3 p-4 md:w-[calc((100%-2.5rem)/3)]";
    article.innerHTML = `
        <img class="aspect-4/3 w-full rounded-xl object-cover lg:aspect-5/4" src="${place.img}" alt="" draggable="false">
        <div><h3 class="text-2xl">${place.ciudad}</h3><p class="subtitle">${place.provincia}</p></div>
        <div><h4 class="label">Qué hay de interés</h4><p class="text-sm">${place.interes.join(", ")}</p></div>
        <div><h4 class="label">Datos históricos</h4><p class="text-sm">${place.historico}</p></div>
      `;
    spainCarrusel.appendChild(article);
  });

  // cambia la información del lugar destacado cada cierto tiempo (se pausa al interactuar)
  let actual = 0;
  const destacar = () => {
    const place = spain[actual];

    featured.querySelector("img").src = place.img;
    featured.querySelectorAll("[data-field]").forEach((el) => {
      const valor = place[el.dataset.field];
      el.textContent = Array.isArray(valor) ? valor.join(", ") : valor;
    });
    actual = (actual + 1) % spain.length;
  };
  destacar();

  setInterval(() => {
    if (!featured.matches(":hover")) destacar();
  }, 7000);
}

// avanza una tarjeta cada cierto tiempo (se pausa al interactuar)
function autoAvance(carrusel) {
  setInterval(() => {
    if (carrusel.matches(":hover, :focus-within") || !carrusel.firstElementChild) return;

    // si el scroll esta al final, vuelve al principio, sino avanza una tarjeta
    const fin = carrusel.scrollLeft + carrusel.clientWidth >= carrusel.scrollWidth - 5;
    const paso = carrusel.firstElementChild.offsetWidth + 20;
    carrusel.scrollTo({ left: fin ? 0 : carrusel.scrollLeft + paso, behavior: "smooth" });
  }, 4000);
}

carruselFunctions(placesCarrusel);
carruselFunctions(spainCarrusel);
autoAvance(placesCarrusel);
autoAvance(spainCarrusel);

function carruselFunctions(carrusel) {
  let presionado = false;
  let inicioX;
  let scrollIzquierda;

  let velocidad = 0;
  let ultimoX = 0;
  let animacionId;

  // mientras se arrastra se quita el snap para que no frene el movimiento
  const seleccionar = (activo) => {
    ["cursor-grabbing", "select-none", "snap-none!"].forEach((c) => carrusel.classList.toggle(c, activo));
  };

  // raton clica en el carrusel
  carrusel.addEventListener("mousedown", (e) => {
    presionado = true;
    seleccionar(true);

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
    if (Math.abs(velocidad) < 0.5) return seleccionar(false);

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
