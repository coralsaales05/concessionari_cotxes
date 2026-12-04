const coches = [
  {
    nombre: "Tesla Model S",
    marca: "Tesla",
    imagen: "imgs/tesla.jpg",
    precio: "94.990 €"
  },
  {
    nombre: "Audi R8",
    marca: "Audi",
    imagen: "imgs/audiR8.jpg",
    precio: "185.000 €"
  },
  {
    nombre: "BMW M5",
    marca: "BMW",
    imagen: "imgs/bmwm5.jpg",
    precio: "162.000 €"
  },
  {
    nombre: "Mercedes Clase A",
    marca: "Mercedes",
    imagen: "imgs/mercedesclasea.jpg",
    precio: "41.500 €"
  }
];

const cardsGrid = document.getElementById("cardsGrid");
const infoMensaje = document.getElementById("infoMensaje");
const navButtons = document.querySelectorAll(".nav-btn");

let marcaActiva = null;

function renderizarCoches(lista) {
  cardsGrid.innerHTML = "";

  lista.forEach((coche) => {
    const tarjeta = document.createElement("article");
    tarjeta.className = "card";

    tarjeta.innerHTML = `
      <img src="${coche.imagen}" alt="${coche.nombre}" />
      <h2 class="card-titulo">${coche.nombre}</h2>
    `;

    tarjeta.addEventListener("click", () => {
      infoMensaje.textContent = `${coche.nombre} (${coche.marca}) — Precio orientativo: ${coche.precio}`;
    });

    cardsGrid.appendChild(tarjeta);
  });
}

navButtons.forEach((boton) => {
  boton.addEventListener("click", () => {
    const marca = boton.dataset.marca;

    if (marcaActiva === marca) {
      marcaActiva = null;
      boton.classList.remove("activa");
      infoMensaje.textContent = "";
      renderizarCoches(coches);
      return;
    }

    navButtons.forEach((b) => b.classList.remove("activa"));
    marcaActiva = marca;
    boton.classList.add("activa");

    const filtrados = coches.filter((c) => c.marca === marca);
    if (filtrados.length > 0) {
      infoMensaje.textContent = `Mostrando coches de ${marca} (pulsa "${marca}" otra vez para ver todos).`;
      renderizarCoches(filtrados);
    } else {
      infoMensaje.textContent = `No hay modelos de ${marca} cargados ahora mismo (pulsa "${marca}" otra vez para volver a todos).`;
      renderizarCoches(coches);
    }
  });
});


renderizarCoches(coches);