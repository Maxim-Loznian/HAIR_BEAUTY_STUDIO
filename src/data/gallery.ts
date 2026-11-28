import type { GalleryCategory, GalleryItem } from './types'

export const galleryFilters: { id: 'all' | GalleryCategory; label: string }[] = [
  { id: 'all', label: 'Усі' },
  { id: 'farbuvannia', label: 'Фарбування' },
  { id: 'stryzhky', label: 'Стрижки' },
  { id: 'vidnovlennia', label: 'Відновлення' },
  { id: 'ukladky', label: 'Укладки' },
]

export const gallery: GalleryItem[] = [
  {
    id: 'g1',
    category: 'farbuvannia',
    title: 'М’яке світло',
    before: '/images/color.jpg',
    after: '/images/style.jpg',
    beforeAlt: 'Ілюстрація волосся до фарбування',
    afterAlt: 'Ілюстрація світлішого волосся після фарбування',
  },
  {
    id: 'g2',
    category: 'stryzhky',
    title: 'Нова форма',
    before: '/images/waves.jpg',
    after: '/images/short.jpg',
    beforeAlt: 'Ілюстрація довшого волосся до стрижки',
    afterAlt: 'Ілюстрація коротшої форми після стрижки',
  },
  {
    id: 'g3',
    category: 'vidnovlennia',
    title: 'Гладкість і блиск',
    before: '/images/wash.jpg',
    after: '/images/care.jpg',
    beforeAlt: 'Ілюстрація волосся до догляду',
    afterAlt: 'Ілюстрація гладкого волосся після догляду',
  },
  {
    id: 'g4',
    category: 'ukladky',
    title: 'Зібраний образ',
    before: '/images/stylist.jpg',
    after: '/images/gloss.jpg',
    beforeAlt: 'Ілюстрація роботи майстра перед укладкою',
    afterAlt: 'Ілюстрація блискучої укладки',
  },
  {
    id: 'g5',
    category: 'farbuvannia',
    title: 'Теплі пасма',
    before: '/images/waves.jpg',
    after: '/images/gloss.jpg',
    beforeAlt: 'Ілюстрація натурального тону',
    afterAlt: 'Ілюстрація теплішого блискучого тону',
  },
  {
    id: 'g6',
    category: 'vidnovlennia',
    title: 'М’якість після догляду',
    before: '/images/color.jpg',
    after: '/images/care.jpg',
    beforeAlt: 'Ілюстрація волосся до відновлювального догляду',
    afterAlt: 'Ілюстрація м’якого волосся після догляду',
  },
]

export const galleryNote =
  'Фотографії ілюстративні (Unsplash). Це приклади образу, а не роботи конкретних клієнтів салону. Реальні фото до і після можна підставити в ті самі файли.'
