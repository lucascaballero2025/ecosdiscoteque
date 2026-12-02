// ====== CONFIGURACIÓN (editá acá y no tenés que tocar el resto) ======
const CONFIG = {
  whatsapp: "59894384385", // 094 384 385 en formato internacional (+598 94 384 385)
  instagram: "https://www.instagram.com/jbueno7428/",
  facebook: "https://www.facebook.com/jbuenodj",
  salones: ["Salón principal", "Salón secundario", "Otro / a definir"], // TODO: poner los nombres reales
  eventos: ["Cumpleaños", "Casamiento", "15 años", "Egresados", "Evento corporativo", "Amplificación", "Publicidad callejera", "Otro"]
};

// Armados: cuando tengas fotos, ponelas en assets/img/ y completá "img". Después esto puede venir de Firebase.
const ARMADOS = [
  { titulo: "Armado Íntimo", desc: "Ideal para cumpleaños y reuniones chicas. Sonido cuidado y luces justas.", items: ["Audio pack chico", "Luces FX", "DJ"], img: "" },
  { titulo: "Armado Social", desc: "El clásico para casamientos y 15 años: pista iluminada y ambiente completo.", items: ["Audio pack medio", "Beam + FX", "Máquina de humo", "DJ"], img: "" },
  { titulo: "Armado Full Show", desc: "Todo el despliegue: pantalla, láser, perimetral y fuegos fríos.", items: ["Pantalla gigante", "Beam, FX, láser y perimetral", "Humo y fuegos fríos", "Audio pack full", "DJ"], img: "" },
  { titulo: "Armado Exterior", desc: "Sonido potente y robusto para eventos al aire libre y publicidad en la calle.", items: ["Amplificación", "Microfonía", "Operador"], img: "" }
];
