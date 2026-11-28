import { FormEvent, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  bookingGroups,
  bookingMasters,
  bookingServiceIds,
  demoScheduleNote,
  demoTimes,
} from '../data/booking'
import { contacts } from '../data/contacts'
import { Button } from './Button'

function todayISO() {
  const now = new Date()
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
  return local.toISOString().slice(0, 10)
}

type FieldErrors = {
  service?: string
  date?: string
  time?: string
  name?: string
  phone?: string
}

export function BookingForm() {
  const [params] = useSearchParams()
  const [done, setDone] = useState(false)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formKey, setFormKey] = useState(0)

  const servicePreset = useMemo(() => {
    const value = params.get('service') ?? ''
    return bookingServiceIds.has(value) ? value : ''
  }, [params])

  const masterPreset = useMemo(() => {
    const value = params.get('master') ?? ''
    return bookingMasters.some((master) => master.id === value) ? value : ''
  }, [params])

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const service = String(data.get('service') ?? '')
    const date = String(data.get('date') ?? '')
    const time = String(data.get('time') ?? '')
    const name = String(data.get('name') ?? '').trim()
    const phone = String(data.get('phone') ?? '').trim()
    const digits = phone.replace(/\D/g, '')
    const next: FieldErrors = {}

    if (!bookingServiceIds.has(service)) next.service = 'Оберіть послугу'
    if (!date) next.date = 'Оберіть дату для прикладу'
    if (!demoTimes.includes(time)) next.time = 'Оберіть час для прикладу'
    if (name.length < 2) next.name = 'Вкажіть ім’я'
    if (digits.length < 10) next.phone = 'Вкажіть номер телефону'

    setErrors(next)
    if (Object.keys(next).length > 0) return

    form.reset()
    setErrors({})
    setDone(true)
  }

  if (done) {
    return (
      <div className="confirm" role="status">
        <p className="eyebrow">Демонстрація</p>
        <h2>Це демонстрація, заявку не збережено і не надіслано</h2>
        <p>
          Ім’я та телефон нікуди не записуються: ні в браузер, ні на сервер. Щоб домовитися про візит,
          зателефонуйте в салон.
        </p>
        <p>
          <a href={contacts.phoneHref}>{contacts.phone}</a>
        </p>
        <div className="confirm__actions">
          <Button
            onClick={() => {
              setDone(false)
              setFormKey((value) => value + 1)
            }}
          >
            Повернутися до форми
          </Button>
          <Button to="/kontakty" variant="ghost">
            Контакти
          </Button>
        </div>
      </div>
    )
  }

  return (
    <form
      key={`${formKey}-${servicePreset}-${masterPreset}`}
      className="form"
      method="post"
      action="#"
      noValidate
      onSubmit={onSubmit}
    >
      <p className="demo-note" id="schedule-demo">
        {demoScheduleNote} Позначок «вільно» і «зайнято» немає — слоти не означають, що майстер вільний.
      </p>
      <label>
        Послуга
        <select name="service" defaultValue={servicePreset} aria-invalid={Boolean(errors.service)}>
          <option value="">Оберіть послугу</option>
          {bookingGroups.map((group) => (
            <optgroup key={group.label} label={group.label}>
              {group.options.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.title}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
        {errors.service && <span className="error">{errors.service}</span>}
      </label>
      <label>
        Майстер
        <select name="master" defaultValue={masterPreset}>
          <option value="">Будь-який майстер</option>
          {bookingMasters.map((master) => (
            <option key={master.id} value={master.id}>
              {master.name}
            </option>
          ))}
        </select>
      </label>
      <div className="form-row">
        <label>
          Дата
          <input
            type="date"
            name="date"
            min={todayISO()}
            aria-describedby="schedule-demo"
            aria-invalid={Boolean(errors.date)}
          />
          {errors.date && <span className="error">{errors.date}</span>}
        </label>
        <label>
          Час
          <select
            name="time"
            defaultValue=""
            aria-describedby="schedule-demo"
            aria-invalid={Boolean(errors.time)}
          >
            <option value="">Приклад часу</option>
            {demoTimes.map((time) => (
              <option key={time} value={time}>
                {time}
              </option>
            ))}
          </select>
          {errors.time && <span className="error">{errors.time}</span>}
        </label>
      </div>
      <div className="form-row">
        <label>
          Ім’я
          <input name="name" type="text" autoComplete="name" aria-invalid={Boolean(errors.name)} />
          {errors.name && <span className="error">{errors.name}</span>}
        </label>
        <label>
          Телефон
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+380"
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone && <span className="error">{errors.phone}</span>}
        </label>
      </div>
      <Button type="submit">Завершити демонстрацію</Button>
    </form>
  )
}
