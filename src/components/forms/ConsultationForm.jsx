import { useState } from 'react'
import { CalendarDays, Clock3, Mail, MapPin, Phone, UserRound } from 'lucide-react'
import Button from '../common/Button'
import Modal from '../common/Modal'
import { submitConsultation } from '../../services/api'

const initialForm = {
  fullName: '',
  email: '',
  phone: '',
  country: '',
  visaType: '',
  preferredDate: '',
  preferredTime: '',
  message: '',
}

const validate = (values) => {
  const errors = {}

  if (!values.fullName.trim()) errors.fullName = 'Full name is required.'
  if (!values.email.trim()) errors.email = 'Email is required.'
  else if (!/\S+@\S+\.\S+/.test(values.email)) errors.email = 'Please provide a valid email.'
  if (!values.phone.trim()) errors.phone = 'Phone number is required.'
  if (!values.country.trim()) errors.country = 'Country is required.'
  if (!values.visaType.trim()) errors.visaType = 'Visa type is required.'
  if (!values.preferredDate) errors.preferredDate = 'Preferred date is required.'
  if (!values.preferredTime) errors.preferredTime = 'Preferred time is required.'
  if (!values.message.trim()) errors.message = 'Message is required.'

  return errors
}

export default function ConsultationForm({ compact = false }) {
  const [values, setValues] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((previous) => ({ ...previous, [name]: value }))
    setErrors((previous) => ({ ...previous, [name]: '' }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const nextErrors = validate(values)

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    setIsSubmitting(true)
    try {
      await submitConsultation(values)
      setShowSuccess(true)
      setValues(initialForm)
      setErrors({})
    } finally {
      setIsSubmitting(false)
    }
  }

  const fieldClass = 'mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200'

  return (
    <>
      <form onSubmit={handleSubmit} className={`${compact ? 'space-y-4' : 'space-y-5'}`}>
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="text-sm font-medium text-slate-700" htmlFor="fullName">Full Name</label>
            <div className="relative">
              <UserRound className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
              <input id="fullName" name="fullName" value={values.fullName} onChange={handleChange} className={`${fieldClass} pl-10 ${errors.fullName ? 'border-red-300' : ''}`} placeholder="Your full name" />
            </div>
            {errors.fullName && <p className="mt-1 text-sm text-red-600">{errors.fullName}</p>}
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700" htmlFor="email">Email</label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
              <input id="email" type="email" name="email" value={values.email} onChange={handleChange} className={`${fieldClass} pl-10 ${errors.email ? 'border-red-300' : ''}`} placeholder="you@example.com" />
            </div>
            {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700" htmlFor="phone">Phone</label>
            <div className="relative">
              <Phone className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
              <input id="phone" name="phone" value={values.phone} onChange={handleChange} className={`${fieldClass} pl-10 ${errors.phone ? 'border-red-300' : ''}`} placeholder="+1 555 123 4567" />
            </div>
            {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700" htmlFor="country">Country</label>
            <div className="relative">
              <MapPin className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
              <input id="country" name="country" value={values.country} onChange={handleChange} className={`${fieldClass} pl-10 ${errors.country ? 'border-red-300' : ''}`} placeholder="Destination country" />
            </div>
            {errors.country && <p className="mt-1 text-sm text-red-600">{errors.country}</p>}
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700" htmlFor="visaType">Visa Type</label>
            <select id="visaType" name="visaType" value={values.visaType} onChange={handleChange} className={`${fieldClass} ${errors.visaType ? 'border-red-300' : ''}`}>
              <option value="">Select a visa type</option>
              <option value="Study Visa">Study Visa</option>
              <option value="Work Visa">Work Visa</option>
              <option value="Visit Visa">Visit Visa</option>
              <option value="Business Visa">Business Visa</option>
              <option value="Family Visa">Family Visa</option>
              <option value="Immigration / Permanent Residency">Immigration / Permanent Residency</option>
            </select>
            {errors.visaType && <p className="mt-1 text-sm text-red-600">{errors.visaType}</p>}
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700" htmlFor="preferredDate">Preferred Date</label>
            <div className="relative">
              <CalendarDays className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
              <input id="preferredDate" type="date" name="preferredDate" value={values.preferredDate} onChange={handleChange} className={`${fieldClass} pl-10 ${errors.preferredDate ? 'border-red-300' : ''}`} />
            </div>
            {errors.preferredDate && <p className="mt-1 text-sm text-red-600">{errors.preferredDate}</p>}
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700" htmlFor="preferredTime">Preferred Time</label>
            <div className="relative">
              <Clock3 className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
              <input id="preferredTime" type="time" name="preferredTime" value={values.preferredTime} onChange={handleChange} className={`${fieldClass} pl-10 ${errors.preferredTime ? 'border-red-300' : ''}`} />
            </div>
            {errors.preferredTime && <p className="mt-1 text-sm text-red-600">{errors.preferredTime}</p>}
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-slate-700" htmlFor="message">Message</label>
          <textarea id="message" name="message" value={values.message} onChange={handleChange} rows="5" className={`${fieldClass} ${errors.message ? 'border-red-300' : ''}`} placeholder="Tell us about your goals, timeline, and any questions." />
          {errors.message && <p className="mt-1 text-sm text-red-600">{errors.message}</p>}
        </div>

        <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
          <Button type="submit" disabled={isSubmitting} className="min-w-45 justify-center">
            {isSubmitting ? 'Submitting...' : 'Request Consultation'}
          </Button>
          <Button type="button" variant="secondary" onClick={() => setValues(initialForm)}>
            Reset
          </Button>
        </div>
      </form>

      <Modal isOpen={showSuccess} onClose={() => setShowSuccess(false)} title="Consultation request sent">
        <div className="space-y-4">
          <p className="text-sm leading-6 text-slate-600">
            Thanks for reaching out. Our team will review your details and contact you at the preferred time.
          </p>
          <Button onClick={() => setShowSuccess(false)} className="w-full justify-center">Close</Button>
        </div>
      </Modal>
    </>
  )
}
