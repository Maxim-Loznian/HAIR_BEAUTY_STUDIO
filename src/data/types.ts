export type Offering = {
  id: string
  title: string
  summary: string
  forWhom: string
  includes: string[]
  duration: string
  image: string
  imageAlt: string
}

export type PriceItem = {
  name: string
  price: string
  note?: string
}

export type PriceGroup = {
  id: string
  title: string
  items: PriceItem[]
}

export type Master = {
  id: string
  name: string
  role: string
  experience: string
  focus: string[]
  bio: string
  image: string
  imageAlt: string
}

export type Review = {
  id: string
  name: string
  service: string
  text: string
}

export type GalleryCategory = 'farbuvannia' | 'stryzhky' | 'vidnovlennia' | 'ukladky'

export type GalleryItem = {
  id: string
  category: GalleryCategory
  title: string
  before: string
  after: string
  beforeAlt: string
  afterAlt: string
}
