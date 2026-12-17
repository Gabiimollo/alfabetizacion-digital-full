/* Configuración de "Mi progreso".

   El Campus es un sitio estático: no se conecta directo a la base de datos.
   Guarda y lee el progreso a través de webhooks de n8n, y n8n habla con
   MongoDB Atlas con la credencial guardada allí. Estas direcciones no son
   secretas: lo que protege los datos es que cada pedido lleva la clave del
   participante y n8n la verifica.

   Mientras webhookLeer o webhookGuardar estén vacíos, el Campus funciona
   como siempre: guarda todo solo en el dispositivo y no muestra el botón
   "Mi progreso". Los pasos para completarlo están en docente/n8n/LEEME.md. */
window.CAMPUS_CONFIG = {
  // Production URL del webhook del flujo "Campus: leer progreso".
  webhookLeer: "https://n8n-vv8a.srv2110018.hstgr.cloud/webhook/campus-leer",
  // Production URL del webhook del flujo "Campus: guardar progreso".
  webhookGuardar: "https://n8n-vv8a.srv2110018.hstgr.cloud/webhook/campus-guardar",
  // Production URL del webhook del flujo "Campus: enviar claves". Vacío: no se muestra "Enviar claves".
  webhookEnviarClaves: "https://n8n-vv8a.srv2110018.hstgr.cloud/webhook/campus-enviar-claves",
  // Production URL del webhook del flujo "Campus: pedir clave". Vacío: no se muestra "¿Perdiste tu clave o no tenés una?".
  webhookPedirClave: "https://n8n-vv8a.srv2110018.hstgr.cloud/webhook/campus-pedir-clave",
  // Enlace a otro formulario "Pedí tu clave" (por ejemplo, de Google). Se usa solo si webhookPedirClave está vacío.
  formularioClave: ""
};
