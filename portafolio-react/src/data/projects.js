// Datos de los proyectos del portafolio. Edita aquí textos, enlaces e imágenes.
import img1 from '../assets/flores-de-la-luna/tablero-de-figma-home-en-escritorio-version-movil-y-ui-kit-handoff.png';
import img2 from '../assets/flores-de-la-luna/inicio.jpg';
import img3 from '../assets/flores-de-la-luna/reservaciones.jpg';
import img4 from '../assets/flores-de-la-luna/galeria.jpg';
import img5 from '../assets/plan-de-incentivos/tablero-de-figma-escritorio-movil-y-ui-kit.png';
import img6 from '../assets/plan-de-incentivos/prototipado-en-figma-conexiones-entre-pantallas.png';
import img7 from '../assets/plan-de-incentivos/inicio.jpg';
import img8 from '../assets/plan-de-incentivos/gana-mas.jpg';
import img9 from '../assets/plan-de-incentivos/mini-bronce.jpg';
import img10 from '../assets/plan-de-incentivos/bronce-inicial.jpg';
import img11 from '../assets/plan-de-incentivos/calificacion-personal.jpg';
import img12 from '../assets/plan-de-incentivos/seminario-de-nuevos-platinos.jpg';
import img13 from '../assets/plan-de-incentivos/lts-punta-cana.jpg';
import img14 from '../assets/plan-de-incentivos/diamond-club-croacia.jpg';
import img15 from '../assets/glister/tablero-de-figma-escritorio-movil-y-ui-kit.png';
import img16 from '../assets/glister/prototipado-en-figma-conexiones-entre-pantallas.png';
import img17 from '../assets/glister/inicio.jpg';
import img18 from '../assets/glister/paso-1-cepillar.jpg';
import img19 from '../assets/glister/paso-2-hilo-dental.jpg';
import img20 from '../assets/glister/paso-3-enjuagar.jpg';
import img21 from '../assets/glister/dr-glister.jpg';
import img22 from '../assets/glister/cuestionario.jpg';
import img23 from '../assets/irresistibles/tablero-de-figma-escritorio-movil-y-ui-kit.png';
import img24 from '../assets/irresistibles/prototipado-en-figma-conexiones-entre-pantallas.png';
import img25 from '../assets/irresistibles/inicio.jpg';
import img26 from '../assets/irresistibles/que-son-y-por-que.jpg';
import img27 from '../assets/irresistibles/ingredientes-naturales.jpg';
import img28 from '../assets/irresistibles/alta-calidad.jpg';
import img29 from '../assets/irresistibles/productos.jpg';
import img30 from '../assets/irresistibles/ficha-de-producto.jpg';
import img31 from '../assets/irresistibles/comprar-por-pais.jpg';

export const projects = [
  {
    id: "flores-de-la-luna",
    theme: "lime",
    title: "Cabañas Flores de la Luna",
    tags: ["UI/UX", "Frontend", "Reservaciones", "PHP · MySQL"],
    description: "Sitio y sistema de reservaciones para cabañas a 40 minutos de Monterrey, en El Porvenir. Cada cabaña tiene su ficha con precio y servicios, y el formulario de reserva está desde el inicio.",
    points: ["Flujo de reservación de punta a punta, con validación de formularios.", "Pagos con PayPal y Mercado Pago, y mapa con APIs de geolocalización.", "Conexión con base de datos MySQL / PHP."],
    links: [{"label": "Ver sitio", "href": "https://floresdelaluna.mx/home"}],
    boards: [
      { src: img1, caption: "Tablero de Figma: Home en escritorio, versión móvil y UI kit & handoff", alt: "Tablero de Figma de Flores de la Luna con el Home en escritorio, el Home en móvil y la página de UI kit y handoff" },
    ],
    pages: [
      { src: img2, caption: "Inicio", alt: "Diseño de la página de inicio con formulario de reservación" },
      { src: img3, caption: "Reservaciones", alt: "Diseño de la página de cabañas en renta" },
      { src: img4, caption: "Galería", alt: "Diseño de la galería de fotos y clientes satisfechos" },
    ],
    shots: [
    ],
  },
  {
    id: "plan-de-incentivos",
    theme: "lilac",
    title: "Amway Plan de Incentivos",
    tags: ["UI/UX", "Frontend", "React · Angular", "TypeScript · Tailwind"],
    description: "Sitio del Plan de Incentivos 2026-2027 de Amway. Explica cómo se gana en el negocio y organiza la información en cuatro apartados, uno por etapa: Nuevo Empresario, Constructor de Negocios, Líderes y Seminario de Negocios. Cada apartado muestra los incentivos o viajes disponibles, a quién aplican, sus requisitos y cuánto se gana.",
    points: ["Diseño en Figma de escritorio y móvil, con UI kit y notas de handoff.", "Un color por apartado para que cada etapa se reconozca de inmediato.", "SPA responsiva y accesible para múltiples dispositivos."],
    links: [{"label": "Ver proyecto", "href": "https://amway-mx-gip.web.app/#/home"}],
    boards: [
      { src: img5, caption: "Tablero de Figma: escritorio, móvil y UI kit", alt: "Tablero de Figma del Plan de Incentivos de Amway con el Home en escritorio, la versión móvil y el UI kit" },
      { src: img6, caption: "Prototipado en Figma: conexiones entre pantallas", alt: "Vista de prototipado en Figma del Plan de Incentivos con las conexiones entre pantallas de escritorio y móvil" },
    ],
    pages: [
    ],
    shots: [
      { src: img7, caption: "Inicio", alt: "Portada del sitio Plan de Incentivos 2026-2027 con el menú de los cuatro apartados" },
      { src: img8, caption: "Gana Más", alt: "Incentivo Gana Más con requisitos y ganancia" },
      { src: img9, caption: "Mini Bronce", alt: "Incentivo Mini Bronce con requisitos y esquema de frontales" },
      { src: img10, caption: "Bronce Inicial", alt: "Incentivo Bronce Inicial con requisitos y ejemplo" },
      { src: img11, caption: "Calificación Personal", alt: "Incentivo de Calificación Personal con porcentajes y promedios pagados" },
      { src: img12, caption: "Seminario de Nuevos Platinos", alt: "Seminario de Nuevos Platinos con requisitos" },
      { src: img13, caption: "LTS Punta Cana", alt: "Viaje LTS a Punta Cana" },
      { src: img14, caption: "Diamond Club Croacia", alt: "Viaje Diamond Club a Croacia con requisitos" },
    ],
  },
  {
    id: "glister",
    theme: "sky",
    title: "Amway Glister",
    tags: ["UI/UX", "Frontend", "React · Angular", "TypeScript · Tailwind"],
    description: "Sitio del sistema de cuidado oral Glister. Explica la rutina en tres pasos (cepillar, usar hilo dental y enjuagar), con cada producto y su botón de compra, y tiene Dr. Glister, un cuestionario de 8 preguntas para conocer la rutina ideal de cuidado bucal.",
    points: ["Diseño en Figma de escritorio y móvil, con UI kit y notas de handoff.", "Navegación paso a paso y cuestionario interactivo.", "Interfaz responsiva y accesible para múltiples dispositivos."],
    links: [{"label": "Ver proyecto", "href": "https://amway-glister.web.app/#/oral-system"}],
    boards: [
      { src: img15, caption: "Tablero de Figma: escritorio, móvil y UI kit", alt: "Tablero de Figma de Amway Glister con el Home en escritorio, la versión móvil y el UI kit y handoff" },
      { src: img16, caption: "Prototipado en Figma: conexiones entre pantallas", alt: "Vista de prototipado en Figma de Glister con las conexiones entre pantallas de escritorio y móvil" },
    ],
    pages: [
    ],
    shots: [
      { src: img17, caption: "Inicio", alt: "Inicio del sitio Glister: dientes limpios, encías sanas y aliento fresco en tres pasos" },
      { src: img18, caption: "Paso 1: Cepillar", alt: "Paso 1 del sistema bucal: cepillar con pasta y cepillo dental Glister" },
      { src: img19, caption: "Paso 2: Hilo dental", alt: "Paso 2 del sistema bucal: usar hilo dental" },
      { src: img20, caption: "Paso 3: Enjuagar", alt: "Paso 3 del sistema bucal: enjuague bucal" },
      { src: img21, caption: "Dr. Glister", alt: "Pantalla de inicio de Dr. Glister para conocer la rutina ideal de cuidado bucal" },
      { src: img22, caption: "Cuestionario", alt: "Primera pregunta del cuestionario de 8 preguntas de Dr. Glister" },
    ],
  },
  {
    id: "irresistibles",
    theme: "pink",
    title: "Amway Naturalmente Irresistibles",
    tags: ["UI/UX", "Frontend", "React · Angular", "TypeScript · Tailwind"],
    description: "Sitio de la campaña Naturalmente Irresistibles de Amway: presenta las marcas y productos (Nutrilite, Artistry, Satinique, g&h y Glister), explica sus ingredientes naturales y la trazabilidad, muestra los sellos de calidad y lleva a comprar según el país.",
    points: ["Carruseles de productos y ficha de cada uno, con modo de uso y botón de compra.", "Secciones claras para ingredientes, calidad y compra por país.", "Interfaz responsiva para celular y escritorio."],
    links: [{"label": "Ver proyecto", "href": "https://irresistibles.web.app/#/why-irresistible"}],
    boards: [
      { src: img23, caption: "Tablero de Figma: escritorio, móvil y UI kit", alt: "Tablero de Figma de Amway Naturalmente Irresistibles con el Home en escritorio, la versión móvil y el UI kit" },
      { src: img24, caption: "Prototipado en Figma: conexiones entre pantallas", alt: "Vista de prototipado en Figma de Naturalmente Irresistibles con las conexiones entre pantallas y componentes" },
    ],
    pages: [
    ],
    shots: [
      { src: img25, caption: "Inicio", alt: "Inicio del sitio con menú y portada de productos" },
      { src: img26, caption: "Qué son y por qué", alt: "Sección que explica qué son y por qué son Naturalmente Irresistibles" },
      { src: img27, caption: "Ingredientes naturales", alt: "Sección de ingredientes naturales y trazabilidad con las marcas" },
      { src: img28, caption: "Alta calidad", alt: "Sellos de calidad por marca: Nutrilite, Artistry, Satinique y g&h" },
      { src: img29, caption: "Productos", alt: "Carrusel de productos Naturalmente Irresistibles" },
      { src: img30, caption: "Ficha de producto", alt: "Ficha de producto con modo de uso y botones de compra" },
      { src: img31, caption: "Comprar por país", alt: "Selección de país para empezar la compra" },
    ],
  },
];
