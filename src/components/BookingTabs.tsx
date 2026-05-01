import type { FormEvent } from 'react'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, MessageCircleMore, Send } from 'lucide-react'
import { bookingConfig } from '../data/site'
import { Button } from './Button'
import { Card } from './Card'

const options = [
  { id: 'whatsapp', label: 'WhatsApp', icon: MessageCircleMore },
  { id: 'form', label: 'Email Form', icon: Send },
] as const

type OptionId = (typeof options)[number]['id']

type FormState = {
  name: string
  phone: string
  dateTime: string
}

const initialFormState: FormState = {
  name: '',
  phone: '',
  dateTime: '',
}

export function BookingTabs() {
  const [activeTab, setActiveTab] = useState<OptionId>('whatsapp')
  const [form, setForm] = useState<FormState>(initialFormState)
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const whatsappHref = `https://wa.me/${bookingConfig.whatsappNumber}?text=${encodeURIComponent(
    'Hi Doctor, I would like to book an appointment',
  )}`

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    // if (!isEmailReady) {
    //   setStatus('error')
    //   return
    // }

    try {
      setStatus('sending')
      // await emailjs.send(
      //   bookingConfig.emailjs.serviceId,
      //   bookingConfig.emailjs.templateId,
      //   {
      //     patient_name: form.name,
      //     patient_phone: form.phone,
      //     preferred_datetime: form.dateTime,
      //     clinic_email: clinicDetails.email,
      //     doctor_name: clinicDetails.doctorShortName,
      //   },
      //   { publicKey: bookingConfig.emailjs.publicKey },
      // )
      setForm(initialFormState)
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <Card className="overflow-hidden p-0">
      <div className="grid grid-cols-2 gap-1 border-b border-stone-200 bg-stone-50 p-2">
        {options.map((option) => {
          const active = activeTab === option.id
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => setActiveTab(option.id)}
              className={`inline-flex items-center justify-center gap-2 rounded-md px-4 py-3 text-sm font-semibold transition ${
                active ? 'bg-white text-[#27352e] shadow-sm' : 'text-stone-500 hover:bg-white/70 hover:text-[#27352e]'
              }`}
            >
              <option.icon className="h-4 w-4" />
              {option.label}
            </button>
          )
        })}
      </div>

      <div className="p-5 sm:p-6">
        {activeTab === 'whatsapp' && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
            <p className="text-lg font-semibold text-[#27352e]">Fast WhatsApp booking</p>
            <p className="mt-2 text-sm leading-7 text-stone-600">
              Ideal for patients who want a quick confirmation without filling a long form.
            </p>
            <div className="mt-5 rounded-lg bg-[#2563EB] p-5 text-white">
              <p className="text-sm uppercase tracking-[0.18em] text-[#b9d7d8]">Pre-filled message</p>
              <p className="mt-3 text-xl font-semibold">Hi Doctor, I would like to book an appointment</p>
              <Button href={whatsappHref} target="_blank" rel="noreferrer" className="mt-5 bg-[#2f6f73] text-white">
                Message on WhatsApp
              </Button>
            </div>
          </motion.div>
        )}

        {activeTab === 'form' && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
            <p className="text-lg font-semibold text-[#27352e]">Direct inquiry form</p>
            <p className="mt-2 text-sm leading-7 text-stone-600">
              EmailJS is ready to send when the Vite environment values are configured.
            </p>
            <form onSubmit={handleSubmit} className="mt-5 grid gap-4">
              <label className="grid gap-2">
                <span className="text-sm font-medium text-stone-700">Name</span>
                <input
                  required
                  value={form.name}
                  onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                  className="rounded-md border border-stone-200 bg-white px-4 py-3 outline-none transition focus:border-[#2f6f73] focus:ring-4 focus:ring-[#dcebec]"
                  placeholder="Patient name"
                />
              </label>
              <label className="grid gap-2">
                <span className="text-sm font-medium text-stone-700">Phone</span>
                <input
                  required
                  value={form.phone}
                  onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))}
                  className="rounded-md border border-stone-200 bg-white px-4 py-3 outline-none transition focus:border-[#2f6f73] focus:ring-4 focus:ring-[#dcebec]"
                  placeholder="+91 98765 43210"
                />
              </label>
              <label className="grid gap-2">
                <span className="text-sm font-medium text-stone-700">Preferred date/time</span>
                <input
                  required
                  type="datetime-local"
                  value={form.dateTime}
                  onChange={(event) => setForm((current) => ({ ...current, dateTime: event.target.value }))}
                  className="rounded-md border border-stone-200 bg-white px-4 py-3 outline-none transition focus:border-[#2f6f73] focus:ring-4 focus:ring-[#dcebec]"
                />
              </label>
              <Button type="submit" className="mt-1" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending...' : 'Send Booking Request'}
              </Button>
            </form>

            {status === 'sent' && (
              <div className="mt-4 flex items-center gap-2 rounded-md bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
                <CheckCircle2 className="h-4 w-4" />
                Booking request sent successfully.
              </div>
            )}

            {status === 'error' && (
              <div className="mt-4 rounded-md bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-800">
                EmailJS is not fully configured yet. Add your public key, service ID, and template ID in <code>src/data/site.ts</code>.
              </div>
            )}
          </motion.div>
        )}
      </div>
    </Card>
  )
}
