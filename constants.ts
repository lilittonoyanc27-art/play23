export interface ShopQuestion {
  sentence: string;
  translation: string;
  options: string[];
  correct: string;
  explanation: string;
  item: string;
  price: string;
}

export const COMPRAR_PAGAR_THEORY = [
  {
    verb: "COMPRAR (Գնել)",
    conjugation: [
      { s: "Yo compr-o", a: "Ես գնում եմ" },
      { s: "Tú compr-as", a: "Դու գնում ես" },
      { s: "Él/Ella compr-a", a: "Նա գնում է" },
      { s: "Nosotros compr-amos", a: "Մենք գնում ենք" },
      { s: "Vosotros compr-áis", a: "Դուք գնում եք" },
      { s: "Ellos compr-an", a: "Նրանք գնում են" }
    ]
  },
  {
    verb: "PAGAR (Վճարել)",
    conjugation: [
      { s: "Yo pag-o", a: "Ես վճարում եմ" },
      { s: "Tú pag-as", a: "Դու վճարում ես" },
      { s: "Él/Ella pag-a", a: "Նա վճարում է" },
      { s: "Nosotros pag-amos", a: "Մենք վճարում ենք" },
      { s: "Vosotros pag-áis", a: "Դուք վճարում եք" },
      { s: "Ellos pag-an", a: "Նրանք վճարում են" }
    ]
  }
];

export const SHOP_DATA: ShopQuestion[] = [
  {
    sentence: "Yo ____ (comprar) una manzana roja.",
    translation: "Ես գնում եմ մի կարմիր խնձոր:",
    options: ["compro", "compras", "compra"],
    correct: "compro",
    explanation: "Yo -> compro. Առաջին դեմք:",
    item: "🍎",
    price: "1€"
  },
  {
    sentence: "¿Tú ____ (pagar) con tarjeta?",
    translation: "Դու քարտո՞վ ես վճարում:",
    options: ["pagas", "pago", "pagan"],
    correct: "pagas",
    explanation: "Tú -> pagas. Հարցական ձև:",
    item: "💳",
    price: "0€"
  },
  {
    sentence: "Ella ____ (comprar) un helado de chocolate.",
    translation: "Նա գնում է շոկոլադե պաղպաղակ:",
    options: ["compra", "compro", "compramos"],
    correct: "compra",
    explanation: "Ella -> compra. Երրորդ դեմք:",
    item: "🍦",
    price: "2€"
  },
  {
    sentence: "Nosotros ____ (pagar) la cuenta.",
    translation: "Մենք վճարում ենք հաշիվը:",
    options: ["pagamos", "pagan", "pagas"],
    correct: "pagamos",
    explanation: "Nosotros -> pagamos.",
    item: "🧾",
    price: "15€"
  },
  {
    sentence: "Ellos ____ (comprar) un coche nuevo.",
    translation: "Նրանք նոր մեքենա են գնում:",
    options: ["compran", "compra", "compras"],
    correct: "compran",
    explanation: "Ellos -> compran. Հոգնակի թիվ:",
    item: "🚗",
    price: "20.000€"
  },
  {
    sentence: "Vosotros ____ (pagar) en efectivo.",
    translation: "Դուք կանխիկ եք վճարում:",
    options: ["pagáis", "pagamos", "pagan"],
    correct: "pagáis",
    explanation: "Vosotros -> pagáis.",
    item: "💵",
    price: "50€"
  },
  {
    sentence: "Mi madre ____ (comprar) pan fresco.",
    translation: "Մայրս թարմ հաց է գնում:",
    options: ["compra", "compro", "compran"],
    correct: "compra",
    explanation: "Mi madre (ella) -> compra.",
    item: "🥖",
    price: "1€"
  },
  {
    sentence: "Yo ____ (pagar) los caramelos.",
    translation: "Ես վճարում եմ կոնֆետների համար:",
    options: ["pago", "pagas", "paga"],
    correct: "pago",
    explanation: "Yo -> pago.",
    item: "🍬",
    price: "3€"
  },
  {
    sentence: "¿Usted ____ (comprar) estas flores?",
    translation: "Դուք (հարգալից) գնո՞ւմ եք այս ծաղիկները:",
    options: ["compra", "compras", "compran"],
    correct: "compra",
    explanation: "Usted -> compra.",
    item: "💐",
    price: "10€"
  },
  {
    sentence: "Ustedes ____ (pagar) el desayuno.",
    translation: "Դուք (հոգնակի) վճարում եք նախաճաշի համար:",
    options: ["pagan", "pagamos", "pagas"],
    correct: "pagan",
    explanation: "Ustedes -> pagan.",
    item: "🥐",
    price: "8€"
  },
  {
    sentence: "Juan y yo ____ (comprar) una pizza.",
    translation: "Խուանը և ես մի պիցցա ենք գնում:",
    options: ["compramos", "compran", "compra"],
    correct: "compramos",
    explanation: "Juan y yo = Nosotros -> compramos.",
    item: "🍕",
    price: "12€"
  },
  {
    sentence: "Los niños ____ (pagar) el cine.",
    translation: "Երեխաները վճարում են կինոյի համար:",
    options: ["pagan", "paga", "pagas"],
    correct: "pagan",
    explanation: "Los niños (ellos) -> pagan.",
    item: "🎬",
    price: "20€"
  },
  {
    sentence: "¿____ (comprar) tú la leche?",
    translation: "Դո՞ւ ես գնում կաթը:",
    options: ["Compras", "Compro", "Compra"],
    correct: "Compras",
    explanation: "Tú -> compras.",
    item: "🥛",
    price: "1€"
  },
  {
    sentence: "Nosotras ____ (pagar) las entradas.",
    translation: "Մենք (աղջիկներով) վճարում ենք տոմսերի համար:",
    options: ["pagamos", "pagan", "pagáis"],
    correct: "pagamos",
    explanation: "Nosotras -> pagamos.",
    item: "🎟️",
    price: "25€"
  },
  {
    sentence: "Él ____ (comprar) un regalo para ti.",
    translation: "Նա մի նվեր է գնում քեզ համար:",
    options: ["compra", "compro", "compras"],
    correct: "compra",
    explanation: "Él -> compra.",
    item: "🎁",
    price: "30€"
  }
];
