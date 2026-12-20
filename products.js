// products.js
// Каталог MDK Shop.
// Файл сгенерирован ботом 20.12.2026 16:49. Правки удобнее делать через бота:
// он пересоберёт этот файл целиком и приложит картинки.

const CATEGORIES = [
  { slug: "tshirts", title: "Футболки", info: "Хлопок 92% / эластан 8%. Плотность 240 г/м². Прямой крой." },
  { slug: "hoodies", title: "Худи", info: "Хлопок 100%. Плотность 280–320 г/м²." },
];

const THEMES = [
  { slug: "berserk", title: "Berserk", cover: "", info: "Коллекция по мотивам манги «Berserk»" },
  { slug: "bleach", title: "Bleach", cover: "", info: "Коллекция по мотивам аниме «Bleach»" },
  { slug: "jujutsu", title: "Jujutsu Kaisen", cover: "", info: "Коллекция по мотивам Jujutsu Kaisen" },
  { slug: "hollow", title: "Hollow Knight", cover: "", info: "Коллекция по мотивам игры Hollow Knight" },
  { slug: "dmc", title: "Devil May Cry", cover: "", info: "Коллекция по мотивам серии Devil May Cry" },
  { slug: "witcher", title: "The Witcher", cover: "", info: "Коллекция по мотивам «The Witcher»" },
  { slug: "one-piece", title: "One Piece", cover: "", info: "Коллекция по мотивам «One Piece»" },
  { slug: "red-dead-redemption", title: "Red Dead Redemption", cover: "", info: "Коллекция по мотивам «Red Dead Redemption»" },
];

const PRODUCTS = [
  {
    id: 1,
    name: "Футболка Berserk 1",
    category: "tshirts",
    theme: "berserk",
    price: 3500,
    sizes: [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    images: [
      "images/prints/berserk1.webp",
      "images/prints/berserk2.webp"
    ],
  },
  {
    id: 2,
    name: "Футболка Griffith",
    category: "tshirts",
    theme: "berserk",
    price: 3000,
    sizes: [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    images: [
      "images/prints/griffith1.webp",
      "images/prints/griffith2.webp"
    ],
  },
  {
    id: 3,
    name: "Футболка Berserk 3",
    category: "tshirts",
    theme: "berserk",
    price: 3600,
    sizes: [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    images: [
      "images/prints/berserk_2_1.webp",
      "images/prints/berserk_2_2.webp"
    ],
  },
  {
    id: 4,
    name: "Футболка Ведьмак",
    category: "tshirts",
    theme: "witcher",
    price: 3500,
    sizes: [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    images: [
      "images/prints/witcher1.webp",
      "images/prints/witcher2.webp"
    ],
  },
  {
    id: 5,
    name: "Футболка DMC 1",
    category: "tshirts",
    theme: "dmc",
    price: 3500,
    sizes: [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    images: [
      "images/prints/dmc1.webp",
      "images/prints/dmc2.webp"
    ],
  },
  {
    id: 6,
    name: "Футболка Hiromi Higuruma",
    category: "tshirts",
    theme: "jujutsu",
    price: 3500,
    sizes: [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    images: [
      "images/prints/higuruma1.webp",
      "images/prints/higuruma2.webp"
    ],
  },
  {
    id: 7,
    name: "Футболка Toji",
    category: "tshirts",
    theme: "jujutsu",
    price: 3500,
    sizes: [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    images: [
      "images/prints/toji1.webp",
      "images/prints/toji2.webp"
    ],
  },
  {
    id: 8,
    name: "Футболка Zoro",
    category: "tshirts",
    theme: "one-piece",
    price: 3500,
    sizes: [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    images: [
      "images/prints/zoro1.webp",
      "images/prints/zoro2.webp"
    ],
  },
  {
    id: 9,
    name: "Худи Berserk",
    category: "hoodies",
    theme: "berserk",
    price: 7000,
    sizes: [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    images: [
      "images/prints/berserk_3_1.webp",
      "images/prints/berserk_3_2.webp",
      "images/prints/berserk_3_3.webp",
      "images/prints/berserk_3_4.webp"
    ],
  },
  {
    id: 10,
    name: "Худи Griffith",
    category: "hoodies",
    theme: "berserk",
    price: 7000,
    sizes: [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    images: [
      "images/prints/berserk_4_1.webp",
      "images/prints/berserk_4_2.webp",
      "images/prints/berserk_4_3.webp",
      "images/prints/berserk_4_4.webp"
    ],
  },
  {
    id: 11,
    name: "Футболка Hollow Knight",
    category: "tshirts",
    theme: "hollow",
    price: 3500,
    sizes: [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    images: [
      "images/prints/hollow1.webp",
      "images/prints/hollow2.webp",
      "images/prints/hollow3.webp"
    ],
  },
  {
    id: 12,
    name: "Футболка Ace",
    category: "tshirts",
    theme: "one-piece",
    price: 3500,
    sizes: [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    images: [
      "images/prints/ace1.webp",
      "images/prints/ace2.webp"
    ],
  },
  {
    id: 13,
    name: "Футболка Luffy",
    category: "tshirts",
    theme: "one-piece",
    price: 3500,
    sizes: [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    images: [
      "images/prints/luffy1.webp",
      "images/prints/luffy2.webp"
    ],
  },
  {
    id: 14,
    name: "Red Dead Redemption",
    category: "tshirts",
    theme: "red-dead-redemption",
    price: 3500,
    sizes: [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    images: [
      "images/prints/red-dead-redemption-14-1.webp",
      "images/prints/red-dead-redemption-14-2.webp"
    ],
    wheelImage: "images/prints/red-dead-redemption-14-wheel.webp",
  },
  {
    id: 15,
    name: "Doflamingo",
    category: "tshirts",
    theme: "one-piece",
    price: 3500,
    sizes: [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    images: [
      "images/prints/doflamingo-15-1.webp",
      "images/prints/doflamingo-15-2.webp"
    ],
    wheelImage: "images/prints/doflamingo-15-wheel.webp",
  },
  {
    id: 16,
    name: "Vergil",
    category: "tshirts",
    theme: "dmc",
    price: 3500,
    sizes: [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    images: [
      "images/prints/vergil-16-1.webp",
      "images/prints/vergil-16-2.webp"
    ],
    wheelImage: "images/prints/vergil-16-wheel.webp",
  },
];

// Доступ к данным из app.js
window.STORE_DATA = { categories: CATEGORIES, themes: THEMES, products: PRODUCTS };
