export const categories = [
  { id: 1, name: 'LED стандартные', slug: 'led-standard' },
  { id: 2, name: 'LED миньон', slug: 'led-minion' },
  { id: 3, name: 'LED спот', slug: 'led-spot' },
  { id: 4, name: 'LED трубчатые', slug: 'led-tube' },
  { id: 5, name: 'LED декоративные', slug: 'led-decorative' },
  { id: 6, name: 'LED панели', slug: 'led-panels' },
  { id: 7, name: 'Накаливания', slug: 'incandescent' },
  { id: 8, name: 'Галогенные', slug: 'halogen' },
  { id: 9, name: 'Люминесцентные', slug: 'fluorescent' },
  { id: 10, name: 'Специальные', slug: 'special' },
];

export const products = [
  {
    id: 1, slug: 'led-e27-10w-4000k',
    name: 'Лампа LED E27 10Вт 4000K', category_id: 1,
    price: 120, stock: 500, image_url: null,
    description: 'Энергоэффективная светодиодная лампа для домашнего и офисного освещения.',
    attributes: [
      { key: 'Мощность', value: '10 Вт' },
      { key: 'Цоколь', value: 'E27' },
      { key: 'Цветовая температура', value: '4000K' },
      { key: 'Световой поток', value: '900 лм' },
      { key: 'Срок службы', value: '25 000 ч' },
      { key: 'Напряжение', value: '220 В' },
    ],
  },
  {
    id: 2, slug: 'led-e27-15w-3000k',
    name: 'Лампа LED E27 15Вт 3000K', category_id: 1,
    price: 150, stock: 300, image_url: null,
    description: 'Тёплый белый свет для уютной атмосферы дома.',
    attributes: [
      { key: 'Мощность', value: '15 Вт' },
      { key: 'Цоколь', value: 'E27' },
      { key: 'Цветовая температура', value: '3000K' },
      { key: 'Световой поток', value: '1350 лм' },
      { key: 'Срок службы', value: '25 000 ч' },
      { key: 'Напряжение', value: '220 В' },
    ],
  },
  {
    id: 3, slug: 'led-e14-7w-2700k',
    name: 'Лампа LED E14 7Вт 2700K', category_id: 2,
    price: 99, stock: 800, image_url: null,
    description: 'Компактная лампа для люстр и бра с цоколем E14.',
    attributes: [
      { key: 'Мощность', value: '7 Вт' },
      { key: 'Цоколь', value: 'E14' },
      { key: 'Цветовая температура', value: '2700K' },
      { key: 'Световой поток', value: '600 лм' },
      { key: 'Срок службы', value: '20 000 ч' },
      { key: 'Напряжение', value: '220 В' },
    ],
  },
  {
    id: 4, slug: 'led-e14-9w-4000k',
    name: 'Лампа LED E14 9Вт 4000K', category_id: 2,
    price: 110, stock: 600, image_url: null,
    description: 'Нейтральный белый свет для кухни и рабочих зон.',
    attributes: [
      { key: 'Мощность', value: '9 Вт' },
      { key: 'Цоколь', value: 'E14' },
      { key: 'Цветовая температура', value: '4000K' },
      { key: 'Световой поток', value: '810 лм' },
      { key: 'Срок службы', value: '20 000 ч' },
      { key: 'Напряжение', value: '220 В' },
    ],
  },
  {
    id: 5, slug: 'led-gu10-7w-3000k',
    name: 'Лампа LED GU10 7Вт 3000K', category_id: 3,
    price: 180, stock: 250, image_url: null,
    description: 'Споттовая лампа для точечных светильников.',
    attributes: [
      { key: 'Мощность', value: '7 Вт' },
      { key: 'Цоколь', value: 'GU10' },
      { key: 'Цветовая температура', value: '3000K' },
      { key: 'Световой поток', value: '560 лм' },
      { key: 'Срок службы', value: '30 000 ч' },
      { key: 'Напряжение', value: '220 В' },
    ],
  },
  {
    id: 6, slug: 'led-gu10-10w-4000k',
    name: 'Лампа LED GU10 10Вт 4000K', category_id: 3,
    price: 210, stock: 200, image_url: null,
    description: 'Мощный спот для акцентного освещения.',
    attributes: [
      { key: 'Мощность', value: '10 Вт' },
      { key: 'Цоколь', value: 'GU10' },
      { key: 'Цветовая температура', value: '4000K' },
      { key: 'Световой поток', value: '900 лм' },
      { key: 'Срок службы', value: '30 000 ч' },
      { key: 'Напряжение', value: '220 В' },
    ],
  },
  {
    id: 7, slug: 'led-t8-18w-60cm',
    name: 'Лампа LED T8 18Вт 60см', category_id: 4,
    price: 320, stock: 150, image_url: null,
    description: 'Трубчатая лампа для офисов и производственных помещений.',
    attributes: [
      { key: 'Мощность', value: '18 Вт' },
      { key: 'Тип', value: 'T8' },
      { key: 'Длина', value: '60 см' },
      { key: 'Цветовая температура', value: '4000K' },
      { key: 'Световой поток', value: '1800 лм' },
    ],
  },
  {
    id: 8, slug: 'led-t8-36w-120cm',
    name: 'Лампа LED T8 36Вт 120см', category_id: 4,
    price: 490, stock: 100, image_url: null,
    description: 'Длинная трубчатая лампа для больших помещений.',
    attributes: [
      { key: 'Мощность', value: '36 Вт' },
      { key: 'Тип', value: 'T8' },
      { key: 'Длина', value: '120 см' },
      { key: 'Цветовая температура', value: '6500K' },
      { key: 'Световой поток', value: '3600 лм' },
    ],
  },
  {
    id: 9, slug: 'led-candle-e14-6w',
    name: 'Лампа LED Свеча E14 6Вт', category_id: 5,
    price: 130, stock: 400, image_url: null,
    description: 'Декоративная свеча для люстр и бра.',
    attributes: [
      { key: 'Мощность', value: '6 Вт' },
      { key: 'Цоколь', value: 'E14' },
      { key: 'Форма', value: 'Свеча' },
      { key: 'Цветовая температура', value: '2700K' },
      { key: 'Световой поток', value: '480 лм' },
    ],
  },
  {
    id: 10, slug: 'led-panel-24w-6500k',
    name: 'Светодиодная панель 24Вт 6500K', category_id: 6,
    price: 890, stock: 80, image_url: null,
    description: 'Встраиваемая панель для подвесных потолков.',
    attributes: [
      { key: 'Мощность', value: '24 Вт' },
      { key: 'Цветовая температура', value: '6500K' },
      { key: 'Световой поток', value: '2400 лм' },
      { key: 'Размер', value: '600×600 мм' },
    ],
  },
  {
    id: 11, slug: 'incandescent-e27-60w',
    name: 'Лампа накаливания E27 60Вт', category_id: 7,
    price: 35, stock: 1000, image_url: null,
    description: 'Классическая лампа накаливания.',
    attributes: [
      { key: 'Мощность', value: '60 Вт' },
      { key: 'Цоколь', value: 'E27' },
      { key: 'Цветовая температура', value: '2700K' },
      { key: 'Световой поток', value: '710 лм' },
    ],
  },
  {
    id: 12, slug: 'halogen-g9-40w',
    name: 'Галогенная лампа G9 40Вт', category_id: 8,
    price: 85, stock: 350, image_url: null,
    description: 'Галогенная лампа для бра и настольных светильников.',
    attributes: [
      { key: 'Мощность', value: '40 Вт' },
      { key: 'Цоколь', value: 'G9' },
      { key: 'Цветовая температура', value: '3000K' },
      { key: 'Световой поток', value: '500 лм' },
    ],
  },
];

export function getProductsByCategory(categoryId) {
  return products.filter(p => p.category_id === categoryId);
}

export function getProductBySlug(slug) {
  return products.find(p => p.slug === slug) || null;
}

export function getCategoryById(id) {
  return categories.find(c => c.id === id) || null;
}
