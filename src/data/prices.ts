import type { PriceGroup } from './types'

export const prices: PriceGroup[] = [
  {
    id: 'color',
    title: 'Фарбування і стрижки',
    items: [
      { name: 'AirTouch', price: 'від 4 800 грн', note: 'залежить від довжини' },
      { name: 'Balayage', price: 'від 4 200 грн' },
      { name: 'Shatush', price: 'від 3 600 грн' },
      { name: 'Мелірування', price: 'від 3 200 грн' },
      { name: 'Фарбування в один тон', price: 'від 2 400 грн' },
      { name: 'Стрижка', price: 'від 900 грн' },
      { name: 'Укладка', price: 'від 700 грн' },
    ],
  },
  {
    id: 'restoration',
    title: 'Відновлення волосся',
    items: [
      { name: 'Гарячий ботокс', price: 'від 2 800 грн' },
      { name: 'Холодний ботокс', price: 'від 2 600 грн' },
      { name: 'Кератин', price: 'від 3 000 грн' },
      { name: 'Нанопластика', price: 'від 3 400 грн' },
      { name: 'Реконструкція', price: 'від 1 400 грн' },
      { name: 'SPA-догляд', price: 'від 1 200 грн' },
    ],
  },
  {
    id: 'scalp',
    title: 'Догляд за шкірою голови',
    items: [
      { name: 'М’яке очищення', price: 'від 800 грн' },
      { name: 'Пілінг шкіри голови', price: 'від 950 грн' },
      { name: 'Зволоження', price: 'від 1 100 грн' },
      { name: 'Ритуал комфорту', price: 'від 1 300 грн' },
    ],
  },
]

export const priceDisclaimer =
  'Це приклад прайсу. Точна вартість залежить від довжини та густоти волосся і узгоджується на консультації.'
