import { useState } from 'react'
import Button from '../common/Button'
import Modal from '../common/Modal'
import { submitContact } from '../../services/api'

const initialState = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
}

const validate = (values) => {
  const errors = {}

  if (!values.name.trim()) errors.name = 'Your name is required.'
  if (!values.email.trim()) errors.email = 'Email is required.'
  else if (!/\S+@\S+\.\S+/.test(values.email)) errors.email = 'Please enter a valid email.'
  if (!values.phone.trim()) errors.phone = 'Phone is required.'
  if (!values.subject.trim()) errors.subject = 'Subject is required.'
  if (!values.message.trim()) errors.message = 'Message is required.'

  return errors
}

export default function ContactForm() {
  const [values, setValues] = useState(initialState)
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [successOpen, setSuccessOpen] = useState(false)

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
      await submitContact(values)
      setValues(initialState)
      setErrors({})
      setSuccessOpen(true)
    } finally {
      setIsSubmitting(false)
    }
  }

  const inputClass = 'mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200'

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label htmlFor="name" className="text-sm font-medium text-slate-700">Name</label>
            <input id="name" name="name" value={values.name} onChange={handleChange} className={`${inputClass} ${errors.name ? 'border-red-300' : ''}`} placeholder="Your full name" />
            {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="email" className="text-sm font-medium text-slate-700">Email</label>
            <input id="email" type="email" name="email" value={values.email} onChange={handleChange} className={`${inputClass} ${errors.email ? 'border-red-300' : ''}`} placeholder="you@example.com" />
            {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="phone" className="text-sm font-medium text-slate-700">Phone</label>
            <input id="phone" name="phone" value={values.phone} onChange={handleChange} className={`${inputClass} ${errors.phone ? 'border-red-300' : ''}`} placeholder="+1 555 234 5678" />
            {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
          </div>

          <div>
            <label htmlFor="subject" className="text-sm font-medium text-slate-700">Subject</label>
            <input id="subject" name="subject" value={values.subject} onChange={handleChange} className={`${inputClass} ${errors.subject ? 'border-red-300' : ''}`} placeholder="How can we help?" />
            {errors.subject && <p className="mt-1 text-sm text-red-600">{errors.subject}</p>}
          </div>
        </div>

        <div>
          <label htmlFor="message" className="text-sm font-medium text-slate-700">Message</label>
          <textarea id="message" rows="6" name="message" value={values.message} onChange={handleChange} className={`${inputClass} ${errors.message ? 'border-red-300' : ''}`} placeholder="Briefly describe your query" />
          {errors.message && <p className="mt-1 text-sm text-red-600">{errors.message}</p>}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Button type="submit" disabled={isSubmitting} className="min-w-45 justify-center">
            {isSubmitting ? 'Sending...' : 'Send Message'}
          </Button>
          <Button type="button" variant="secondary" onClick={() => setValues(initialState)}>Reset</Button>
        </div>
      </form>

      <Modal isOpen={successOpen} onClose={() => setSuccessOpen(false)} title="Message sent successfully">
        <p className="text-sm leading-6 text-slate-600">Our team has received your message and will be in touch shortly.</p>
        <div className="mt-4 flex justify-end">
          <Button onClick={() => setSuccessOpen(false)}>Close</Button>
        </div>
      </Modal>
    </>
  )
}
