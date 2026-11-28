import { masters } from './masters'
import { restoration } from './restoration'
import { scalpCare } from './scalp'
import { services } from './services'

export type BookingOption = {
  id: string
  title: string
}

export const bookingGroups: { label: string; options: BookingOption[] }[] = [
  { label: 'Послуги', options: services.map(({ id, title }) => ({ id, title })) },
  { label: 'Відновлення волосся', options: restoration.map(({ id, title }) => ({ id, title })) },
  { label: 'Догляд за шкірою голови', options: scalpCare.map(({ id, title }) => ({ id, title })) },
]

export const bookingServiceIds = new Set(
  bookingGroups.flatMap((group) => group.options.map((option) => option.id)),
)

export const bookingMasters = masters.map(({ id, name }) => ({ id, name }))

export const demoTimes = ['10:00', '12:00', '14:00', '16:00', '18:00']

export const demoScheduleNote =
  'Дата й час — демонстрація інтерфейсу. Обрані значення не показують реальну зайнятість майстрів.'
