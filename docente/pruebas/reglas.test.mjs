/* Prueba las reglas de firestore.rules con el emulador de Firebase.
   Desde la raíz del repositorio, con Java instalado:
     npm i --no-save firebase firebase-tools
     npx firebase emulators:exec --project demo-campus --only auth,firestore "node docente/pruebas/reglas.test.mjs" */
import { initializeApp, deleteApp } from "firebase/app";
import { getAuth, connectAuthEmulator, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { getFirestore, connectFirestoreEmulator, doc, getDoc, setDoc, deleteDoc, collection, getDocs, updateDoc } from "firebase/firestore";
import { createRequire } from "module";
import { createHash } from "crypto";
const C = createRequire(import.meta.url)("../../claves.js");
let ok = 0, mal = 0;
const esperar = async (nombre, p, debe) => { try { await p; if (debe) { ok++; console.log("✔", nombre); } else { mal++; console.log("✘ debía fallar:", nombre); } } catch (e) { if (!debe) { ok++; console.log("✔ (denegado)", nombre); } else { mal++; console.log("✘", nombre, e.code || e.message); } } };
async function cuenta(nombre) {
  const app = initializeApp({ apiKey: "demo", projectId: "demo-campus" }, nombre);
  const au = getAuth(app); connectAuthEmulator(au, "http://127.0.0.1:9099", { disableWarnings: true });
  const db = getFirestore(app); connectFirestoreEmulator(db, "127.0.0.1", 8080);
  const k = C.normalizar(C.generar());
  const correo = createHash("sha256").update(k).digest("hex").slice(0, 32) + "@clave.campus.invalid";
  await createUserWithEmailAndPassword(au, correo, k);
  return { app, au, db, uid: au.currentUser.uid, k, correo };
}
const a = await cuenta("a"), b = await cuenta("b");
console.log("correo sintético aceptado por Auth:", a.correo);
// volver a entrar con la misma clave
await esperar("signIn con la misma clave", signInWithEmailAndPassword(a.au, a.correo, a.k), true);
const ra = doc(a.db, "progreso", a.uid);
await esperar("A crea su progreso", setDoc(ra, { datos: { "campus:progreso": { v: "{}", t: 1 } } }, { merge: true }), true);
await esperar("A actualiza su progreso (merge)", setDoc(ra, { datos: { "campus:x:tema-1:campo:0": { v: "hola", t: 2 } } }, { merge: true }), true);
await esperar("A lee su progreso", getDoc(ra).then(s => { if (Object.keys(s.data().datos).length !== 2) throw new Error("merge"); }), true);
await esperar("A borra una clave con v:null", setDoc(ra, { datos: { "campus:x:tema-1:campo:0": { v: null, t: 3 } } }, { merge: true }), true);
await esperar("B lee el progreso de A", getDoc(doc(b.db, "progreso", a.uid)), false);
await esperar("B escribe el progreso de A", setDoc(doc(b.db, "progreso", a.uid), { datos: {} }, { merge: true }), false);
await esperar("B borra el progreso de A", deleteDoc(doc(b.db, "progreso", a.uid)), false);
await esperar("B lista la colección progreso", getDocs(collection(b.db, "progreso")), false);
await esperar("A agrega otro campo además de datos", setDoc(ra, { otro: 1 }, { merge: true }), false);
await esperar("A pone datos como texto", setDoc(ra, { datos: "x" }), false);
const muchos = {}; for (let i = 0; i < 3001; i++) muchos["campus:k" + i] = { v: "1", t: 1 };
await esperar("A sube más de 3000 entradas", setDoc(ra, { datos: muchos }), false);
await esperar("A escribe en docentes/su uid", setDoc(doc(a.db, "docentes", a.uid), { webhook: "x" }), false);
await esperar("A lee docentes/su uid (no existe)", getDoc(doc(a.db, "docentes", a.uid)), true);
await esperar("A lista docentes", getDocs(collection(a.db, "docentes")), false);
await esperar("A lee docentes de B", getDoc(doc(a.db, "docentes", b.uid)), false);
await esperar("A escribe en otra colección", setDoc(doc(a.db, "otra", "x"), { a: 1 }), false);
await esperar("A borra su progreso", deleteDoc(ra), true);
// sin sesión
const anon = initializeApp({ apiKey: "demo", projectId: "demo-campus" }, "anon");
const dbn = getFirestore(anon); connectFirestoreEmulator(dbn, "127.0.0.1", 8080);
await esperar("sin sesión lee progreso de B", getDoc(doc(dbn, "progreso", b.uid)), false);
console.log(`\n${ok} bien, ${mal} mal`);
process.exit(mal ? 1 : 0);
