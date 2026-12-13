/* Configuración de Firebase para "Mi progreso".

   Mientras apiKey esté vacío, el Campus funciona como siempre: guarda todo
   solo en el dispositivo y no muestra el botón "Mi progreso".

   Para activarlo, pegá acá el objeto de configuración de la app web de
   Firebase (consola de Firebase > Configuración del proyecto > Tus apps).
   Esta configuración es pública por diseño: lo que protege los datos son
   las reglas de firestore.rules, no esconder estos valores. */
window.FIREBASE_CONFIG = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};

window.CAMPUS_OPCIONES = {
  // Enlace al formulario "Pedí tu clave". Vacío: no se muestra "No tengo clave: pedila acá".
  formularioClave: "",
  // Dominio de los correos sintéticos de Firebase Authentication. No recibe correo.
  dominioClaves: "clave.campus.invalid",
  // Solo para pruebas locales con el emulador de Firebase. En el sitio publicado, null.
  emulador: null // ej.: { auth: "http://127.0.0.1:9099", firestore: { host: "127.0.0.1", puerto: 8080 } }
};
