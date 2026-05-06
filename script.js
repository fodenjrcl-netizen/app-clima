
let menuOpen = false;

let ciudadSeleccionada = "";

const menuBtn = document.getElementById("menuBtn");
const menuIcon = document.getElementById("menuIcon");
const sideMenu = document.getElementById("sideMenu");
const closeMenu = document.getElementById("closeMenu");
const ciudadList = document.getElementById("ciudadList");
const consultarBtn = document.getElementById("consultar");
const errorDiv = document.getElementById("error");
const resultadoDiv = document.getElementById("resultado");
const cityFilter = document.getElementById("cityFilter");

let ciudades = [];

menuBtn.addEventListener("click", () => {
  if (!menuOpen) {
    sideMenu.classList.remove("menu-leave");
    sideMenu.classList.add("menu-enter");
    sideMenu.style.transform = "translateX(0)";
    menuBtn.classList.add("hidden"); // 👈 oculta el botón hamburguesa
    menuOpen = true;
  }
});

// Botón X dentro del menú
closeMenu.addEventListener("click", cerrarMenu);
function cerrarMenu() {
  sideMenu.classList.remove("menu-enter");
  sideMenu.classList.add("menu-leave");
  setTimeout(() => {
    sideMenu.style.transform = "translateX(-100%)";
    menuBtn.classList.remove("hidden"); // 👈 muestra el botón hamburguesa
  }, 320);
  menuOpen = false;
}


// Cargar ciudades
fetch("backend/ciudades.php")

  .then(res => res.json())
  .then(data => {
    ciudades = Array.isArray(data) ? data : [];
    renderCiudades(ciudades);
    // Selección inicial: La Vela de Coro
ciudadSeleccionada = "La Vela de Coro";
consultarBtn.disabled = false;

// Marcar visualmente en la lista
[...ciudadList.children].forEach(li => {
  if (li.textContent === "La Vela de Coro") {
    li.classList.add("bg-blue-200");
  }
});

// Consultar clima automáticamente
fetch(`backend/clima.php?ciudad=${encodeURIComponent(ciudadSeleccionada)}`)
  .then(res => res.json())
  .then(data => {
    if (data.status === "success") {
      mostrarClima({
        city: data.ciudad,
        description: data.descripcion,
        temp: data.temperatura,
        humidity: data.humedad,
        wind: data.viento,
        pronostico: data.pronostico
      });
    }
  })
  .catch(() => {
    errorDiv.textContent = "No se pudo cargar el clima inicial";
  });

  })
  .catch(() => {
    errorDiv.textContent = "No se pudieron cargar las ciudades";
  });

// Render de ciudades con eventos
function renderCiudades(list) {
  ciudadList.innerHTML = "";
  list.forEach(c => {
    const li = document.createElement("li");
    li.textContent = c;
    li.className = "cursor-pointer p-2 rounded hover:bg-blue-100 transition select-none";
    // Prevenir selección de texto y foco
    li.tabIndex = -1;       // no permite foco
    li.style.userSelect = "none";
    li.style.cursor = "pointer";
    li.style.outline = "none"; // quitar outline de foco
    
    // Prevenir eventos que causan selección
    li.addEventListener("mousedown", (e) => e.preventDefault());
    li.addEventListener("dblclick", (e) => e.preventDefault());
    li.addEventListener("selectstart", (e) => e.preventDefault());
    li.addEventListener("focus", (e) => e.preventDefault());
    
    li.addEventListener("click", () => {
      ciudadSeleccionada = c;
      consultarBtn.disabled = false; // habilita consultar
      // Marca visual la ciudad seleccionada
      [...ciudadList.children].forEach(el => el.classList.remove("bg-blue-200"));
      li.classList.add("bg-blue-200");
    });
    ciudadList.appendChild(li);
  });
}

// Filtro de ciudades
cityFilter.addEventListener("input", (e) => {
  const term = e.target.value.trim().toLowerCase();
  const filtered = ciudades.filter(c => c.toLowerCase().includes(term));
  renderCiudades(filtered);
});

  

  function mostrarClima(data) {
  const climaDiv = document.getElementById("clima");
  const resultado = document.getElementById("resultado");

  // Capitalizar la primera letra de la descripción
  data.description = data.description.charAt(0).toUpperCase() + data.description.slice(1);

  // Determinar icono según descripción
  const desc = data.description.toLowerCase();
  let icono = "termometro.png"; // por defecto

  if (desc.includes("nube") || desc.includes("nuboso")) {
    icono = "soldetasdenube.png";
  } else if (desc.includes("sol") || desc.includes("despejado") || desc.includes("cielo claro")) {
    icono = "icons8-sun.svg";
  } else if (desc.includes("lluvia")) {
    icono = "nubeconlluvia.png";
  }
 



// Inyectar tarjeta completa en #resultado 
resultado.innerHTML = `
  <div class="presentacion opacity-0 transition-opacity duration-700">
    <h1 class="text-3xl font-bold mb-4">${data.city}</h1>
    <div class="flex flex-col items-center gap-4 mb-4">
      <img src="iconos/${icono}" alt="Clima" width="80" height="80">
      <p class="text-xl">${data.description}</p>
    </div>
    <p class="text-5xl font-bold">${data.temp}</p>
    <p class="mt-2 text-lg"><i class="wi wi-humidity"></i> Humedad: ${data.humidity}</p>
    <p class="text-lg"><i class="wi wi-strong-wind"></i> Viento: ${data.wind}</p>
  </div>
`;
setTimeout(() => {
  const tarjeta = document.querySelector(".presentacion");
  if (tarjeta) tarjeta.classList.add("opacity-100");
}, 50);

  if (data.pronostico && data.pronostico.length > 0) {
    const diasHTML = data.pronostico.map(d => {
      // Capitalizar la primera letra de la descripción del pronóstico
      d.descripcion = d.descripcion.charAt(0).toUpperCase() + d.descripcion.slice(1);
      return `
      <div class="flex flex-col items-center bg-white/10 text-white p-4 rounded-lg w-24">
        <span class="font-semibold">${d.dia}</span>
        <img src="https://openweathermap.org/img/wn/${d.icon}@2x.png" alt="${d.descripcion}" class="w-10 h-10 my-2">
        <span>${d.descripcion}</span>
        <span class="font-bold">${d.temp}</span>
      </div>
    `;
    }).join("");


  resultado.innerHTML += `
  <h2 class="text-2xl font-bold mt-14 mb-1">Próximos días</h2>
  <div class="presentacion opacity-0 transition-opacity duration-700 flex gap-4 justify-center flex-wrap">
    ${diasHTML}
  </div>
  `;
  setTimeout(() => {
  document.querySelectorAll(".presentacion").forEach(tarjeta => {
    tarjeta.classList.add("opacity-100");
  });
}, 50);
}
}


async function cargarClima(ciudad) {
  try {
    const apiKey = "5af163d73eb763e4f0479652ad20c406"; // reemplaza con tu API key
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&units=metric&appid=${apiKey}`;

    const resp = await fetch(url);
    const data = await resp.json();

    // Rellenar datos en el DOM
   // document.getElementById('temp').textContent = `${Math.round(data.main.temp)} °C`;
    //document.getElementById('humedad').innerHTML = `<i class="wi wi-humidity"></i> Humedad: ${data.main.humidity}%`;
    //document.getElementById('viento').innerHTML = `<i class="wi wi-strong-wind"></i> Viento: ${data.wind.speed} m/s`;

    // Activar animación
    document.getElementById('clima').classList.add('visible');
  } catch (error) {
    console.error("Error cargando clima:", error);
  }
}

// Al cargar la página, pedir clima de una ciudad por defecto
document.addEventListener('DOMContentLoaded', () => {
  cargarClima("Coro"); // o la ciudad que quieras mostrar al inicio
});




// Consultar clima
consultarBtn.addEventListener("click", () => {
  if (!ciudadSeleccionada) {
    errorDiv.textContent = "Selecciona una ciudad primero";
    return;
  }
  errorDiv.textContent = "";
  resultadoDiv.innerHTML = `
    <div class="text-center text-gray-600">
      <div class="animate-spin h-8 w-8 border-4 border-blue-500 border-t-transparent rounded-full mx-auto"></div>
      <p class="mt-2">Consultando clima...</p>
    </div>
  `;

  fetch(`backend/clima.php?ciudad=${encodeURIComponent(ciudadSeleccionada)}`)
 
    .then(res => res.json())
    .then(data => {
      if (data.status === "success") {
        mostrarClima({
          city: data.ciudad,
          description: data.descripcion,
          temp: data.temperatura,
          humidity: data.humedad,
          wind: data.viento,
          pronostico: data.pronostico
       });
         cerrarMenu();
      } else {
        errorDiv.textContent = data.message || "No se pudo obtener el clima";
        resultadoDiv.innerHTML = "";
      }
    })
    .catch(() => {
      errorDiv.textContent = "Error de conexión con el backend";
      resultadoDiv.innerHTML = "";
    });
});
window.addEventListener("load", () => {
  const tarjeta = document.querySelector(".presentacion");
  if (tarjeta) {
    tarjeta.classList.add("visible");
  }
});

//Hora en tiempo 
function mostrarHora() {
  const horaDiv = document.getElementById("hora");
  const ahora = new Date();

  const opciones = {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  };

  horaDiv.textContent = ahora.toLocaleTimeString('es-VE', opciones);
}
// Actualizar cada segundo
setInterval(mostrarHora, 1000);
/*Animaciones para la lista de ciudades*/
document.addEventListener('DOMContentLoaded', () => {
  const lista = document.getElementById('ciudadList');

  // Prevenir selección de texto en toda la lista
  lista.addEventListener('selectstart', (e) => e.preventDefault());
  lista.addEventListener('mousedown', (e) => {
    if (e.target.tagName === 'LI') {
      e.preventDefault();
    }
  });

  lista.addEventListener('click', (e) => {
    const item = e.target.closest('li');
    if (!item) return;

    // Quitar selección previa
    lista.querySelectorAll('li').forEach(li => li.classList.remove('seleccionada'));

    // Marcar la ciudad clickeada
    item.classList.add('seleccionada');
  });
});