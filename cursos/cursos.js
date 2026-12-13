/* =====================================================================
   CURSOS DEL CAMPUS
   Para agregar un curso nuevo, copiá uno de los bloques de abajo y
   cambiá sus datos. Campos:
   - id:          nombre corto, sin espacios ni tildes (se usa en la dirección, ej. #planillas-de-calculo)
   - titulo, descripcion
   - color:       "violeta", "verde", "naranja" o "celeste"
   - icono:       "computadora", "planilla", "cursor" o "chispa"
   - disponible:  true cuando el curso ya tiene clases para abrir
   - temas:       lista corta que se muestra en la tarjeta
   - bloques:     cada bloque con su nombre y sus clases.
                  Una clase con lista: true se puede abrir.

   DÓNDE VAN LAS CLASES
   Cada clase es un archivo Markdown en la carpeta cursos/<id del curso>/
   con el nombre clase_NN.md (ej. cursos/planillas-de-calculo/clase_05.md).
   La página clase.html lo lee y lo muestra con el diseño del Campus:
   para corregir una clase alcanza con reemplazar su archivo .md.
   ===================================================================== */
window.CURSOS = [
  {
    id: "autonomia-digital",
    titulo: "Alfabetización Digital",
    descripcion: "Para manejar la computadora, los documentos, la inteligencia artificial, internet, el correo y los trámites cotidianos sin depender de nadie.",
    color: "violeta",
    icono: "computadora",
    disponible: true,
    temas: ["Windows", "Word", "Inteligencia artificial", "Internet", "Gmail", "Trámites online"],
    bloques: [
      { nombre: "Fundamentos de Informática y Windows", clases: [
        { n: 1, titulo: "¿Qué es la informática? Hardware, software y encendido correcto", lista: true },
        { n: 2, titulo: "El teclado y el mouse", lista: true },
        { n: 3, titulo: "El sistema operativo y Windows", lista: true },
        { n: 4, titulo: "El Explorador de archivos", lista: true },
        { n: 5, titulo: "Del celular a la PC: repaso del Explorador", lista: true },
        { n: 6, titulo: "Introducción a Microsoft Word", lista: true },
        { n: 7, titulo: "Word: párrafos, imágenes, impresión y PDF", lista: true }
      ]},
      { nombre: "Inteligencia Artificial y Generación de Textos", clases: [
        { n: 8, titulo: "¿Qué es la inteligencia artificial?", lista: true },
        { n: 9, titulo: "Cómo pedirle a la IA: la consigna", lista: true },
        { n: 10, titulo: "Mejorar, resumir y llevar el texto a Word", lista: true }
      ]},
      { nombre: "Internet, Navegadores y Buscadores", clases: [
        { n: 11, titulo: "¿Qué es Internet? Google Chrome" },
        { n: 12, titulo: "Búsquedas efectivas en Google" },
        { n: 13, titulo: "Navegación segura y privacidad" },
        { n: 14, titulo: "Modo invitado de Chrome y Mozilla Firefox" }
      ]},
      { nombre: "Correo Electrónico (Gmail)", clases: [
        { n: 15, titulo: "El correo electrónico y la cuenta de Gmail" },
        { n: 16, titulo: "Enviar, responder y escribir un buen correo" },
        { n: 17, titulo: "Firma y archivos adjuntos" },
        { n: 18, titulo: "Spam, borradores, búsqueda y etiquetas" }
      ]},
      { nombre: "Autonomía en el Día a Día", clases: [
        { n: 19, titulo: "Google Calendar" },
        { n: 20, titulo: "Google Keep: notas y recordatorios" },
        { n: 21, titulo: "WhatsApp Web" }
      ]},
      { nombre: "Documentos y Archivos", clases: [
        { n: 22, titulo: "Google Drive" },
        { n: 23, titulo: "Google Docs" },
        { n: 24, titulo: "Google Sheets básico" },
        { n: 25, titulo: "Escaneo de documentos con el celular" }
      ]},
      { nombre: "Comunicación, Recuerdos y Lectura", clases: [
        { n: 26, titulo: "Videoconferencias: Meet y Zoom" },
        { n: 27, titulo: "Google Fotos: copia de seguridad y álbumes compartidos" },
        { n: 28, titulo: "Kindle" }
      ]},
      { nombre: "Seguridad, Trámites y Dinero", clases: [
        { n: 29, titulo: "Seguridad: verificación en dos pasos y estafas" },
        { n: 30, titulo: "Home banking y billeteras virtuales" },
        { n: 31, titulo: "Trámites online y firma digital" },
        { n: 32, titulo: "Compras online y suscripciones" }
      ]},
      { nombre: "Resolución de Problemas", clases: [
        { n: 33, titulo: "Mantenimiento del celular y la PC" }
      ]}
    ]
  },
  {
    id: "planillas-de-calculo",
    titulo: "Planillas de Cálculo",
    descripcion: "Para organizar, calcular y presentar los números de un comercio con Google Sheets. Clase a clase se construye un sistema de gestión completo: inventario, registro de ventas y tablero de control.",
    color: "verde",
    icono: "planilla",
    disponible: true,
    temas: ["Formato", "Validación de datos", "Fórmulas y funciones", "BUSCARX y SUMAR.SI", "Gráficos", "Examen integrador"],
    bloques: [
      { nombre: "La Planilla y su Formato", clases: [
        { n: 1, titulo: "Introducción a la planilla de cálculo", lista: true },
        { n: 2, titulo: "Formato y estilo de celdas", lista: true }
      ]},
      { nombre: "Datos, Fórmulas y Funciones", clases: [
        { n: 3, titulo: "Organizar y gestionar los datos", lista: true },
        { n: 4, titulo: "Fórmulas y funciones básicas", lista: true },
        { n: 5, titulo: "Buscar datos entre hojas: BUSCARX", lista: true },
        { n: 6, titulo: "Funciones condicionales para resumir: SUMAR.SI", lista: true }
      ]},
      { nombre: "Visualización y Examen Final", clases: [
        { n: 7, titulo: "Gráficos y tablero de control", lista: true },
        { n: 8, titulo: "Examen final integrador", lista: true }
      ]}
    ]
  },
  {
    id: "ia-aplicada-al-trabajo",
    titulo: "IA aplicada al trabajo",
    descripcion: "Taller para usar la IA en el trabajo con cuentas personales gratuitas: qué delegar y qué datos cuidar, cómo pedir y limitar la IA a tus documentos, y cómo armar skills y agentes.",
    color: "celeste",
    icono: "chispa",
    disponible: true,
    temas: ["Privacidad y datos", "Instrucciones y proyectos", "Cuadernos", "Canvas", "Skills", "Agentes y conectores"],
    bloques: [
      { nombre: "Taller: herramientas, criterios y seguridad", clases: [
        { n: 1, titulo: "Qué le doy a la IA", lista: true },
        { n: 2, titulo: "Cómo le pido y cómo lo limito a mis documentos", lista: true },
        { n: 3, titulo: "Skills y agentes", lista: true }
      ]}
    ]
  },
  {
    id: "habilidades-digitales",
    titulo: "Habilidades Digitales",
    descripcion: "Las clases de este curso se suman próximamente al campus.",
    color: "naranja",
    icono: "cursor",
    disponible: false,
    temas: [],
    bloques: []
  }
];
