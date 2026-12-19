export type Coupon = { day: number; title: string; description: string };

/** Un acertijo por día, en orden: el día 1 es el primero. */
const riddles = [
  "Tengo palabras sin tener voz; me abres y escuchas a tu amor.",
  "Soy dulce y de cacao, si me aprietas en tu mano me derrito.",
  "Vengo en un palito y duro más si no me muerdes.",
  "Me estiras, me inflas, hago ¡pop! y vuelvo a empezar.",
  "Soy fresca y huelo a limón; con un toque, tu cara vuelve a brillar.",
  "Guardo un momento que no volverá, pero siempre puedes mirar.",
  "Rodeo tu muñeca para que me lleves contigo.",
  "Marco dónde te quedaste para que la historia no se pierda.",
  "Me doblan con paciencia y florezco sin necesitar agua.",
  "Soy pequeño, suave y cremoso; envuelto vengo y en tu boca me deshago.",
  "Huelo a limón y dejo tus manos limpias sin necesitar agua.",
  "Salto en la olla y me vuelvo blanca; en el cine soy la reina.",
  "Evito que tus labios se partan con el frío.",
  "Soy redonda, crujiente y feliz junto a un vaso de leche.",
  "Sujeto tu cabello cuando te estorba al mirar.",
  "No soy dinero, pero valgo por unas manos que quitan tu cansancio.",
  "Vivo en un sobre y con agua caliente suelto mi aroma.",
  "Caliente y espumoso, en diciembre te abrazo por dentro.",
  "Me pegan donde quieren y alegro cualquier cuaderno.",
  "Estoy hecho de pedazos y solo juntos mostramos quiénes somos.",
  "Escribo lo que dictas y dejo mi huella en el papel; si te equivocas, mi compañero lo borra.",
  "Guardo muchas razones, y todas hablan de ti.",
  "No soy llave, pero abro una tarde donde tú eliges qué ver.",
  "Hay una mesa, algo preparado por mí y alguien que quiere mirarte.",
  "Ninguna caja me puede envolver; te lo doy cada día y vuelve a crecer.",
];

export const coupons: readonly Coupon[] = riddles.map((riddle, i) => ({
  day: i + 1,
  title: "¿Qué regalo soy?",
  description: riddle,
}));
