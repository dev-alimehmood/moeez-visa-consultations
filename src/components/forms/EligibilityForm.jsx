import { useMemo, useState } from 'react'
import Button from '../common/Button'

const initialState = {
  country: '',
  visaType: '',
  age: '',
  education: '',
  employment: '',
  purpose: '',
  budget: '',
}

const validationRules = {
  country: 'Please select a destination country.',
  visaType: 'Please select a visa type.',
  age: 'Please enter your age.',
  education: 'Please select your education level.',
  employment: 'Please select your employment status.',
  purpose: 'Please select your travel purpose.',
  budget: 'Please select your budget range.',
}

export default function EligibilityForm() {
  const [form, setForm] = useState(initialState)
  const [errors, setErrors] = useState({})
  const [result, setResult] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((previous) => ({ ...previous, [name]: value }))
    setErrors((previous) => ({ ...previous, [name]: '' }))
  }

  const score = useMemo(() => {
    let total = 0
    if (form.country) total += 1
    if (form.visaType) total += 1
    if (Number(form.age) >= 18 && Number(form.age) <= 40) total += 1
    if (form.education) total += 1
    if (form.employment) total += 1
    if (form.purpose) total += 1
    if (form.budget) total += 1
    return total
  }, [form])

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = {}

    Object.entries(validationRules).forEach(([key, message]) => {
      if (!form[key]) nextErrors[key] = message
    })

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setResult('')
      return
    }

    const profileSuitable = score >= 5
    setResult(
      profileSuitable
        ? 'Your profile appears suitable for further consultation.'
        : 'Your profile may require additional assessment.'
    )
    setErrors({})
  }

  const inputClass = 'mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200'

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label htmlFor="country" className="text-sm font-medium text-slate-700">Destination Country</label>
            <select id="country" name="country" value={form.country} onChange={handleChange} className={`${inputClass} ${errors.country ? 'border-red-300' : ''}`}>
              <option value="">Select a country</option>
              <option value="United Kingdom">United Kingdom</option>
              <option value="Canada">Canada</option>
              <option value="Australia">Australia</option>
              <option value="Germany">Germany</option>
              <option value="United States">United States</option>
              <option value="UAE">UAE</option>
              <option value="New Zealand">New Zealand</option>
            </select>
            {errors.country && <p className="mt-1 text-sm text-red-600">{errors.country}</p>}
          </div>

          <div>
            <label htmlFor="visaType" className="text-sm font-medium text-slate-700">Visa Type</label>
            <select id="visaType" name="visaType" value={form.visaType} onChange={handleChange} className={`${inputClass} ${errors.visaType ? 'border-red-300' : ''}`}>
              <option value="">Select visa type</option>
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
            <label htmlFor="age" className="text-sm font-medium text-slate-700">Age</label>
            <input id="age" type="number" min="18" max="70" name="age" value={form.age} onChange={handleChange} className={`${inputClass} ${errors.age ? 'border-red-300' : ''}`} placeholder="e.g. 29" />
            {errors.age && <p className="mt-1 text-sm text-red-600">{errors.age}</p>}
          </div>

          <div>
            <label htmlFor="education" className="text-sm font-medium text-slate-700">Education Level</label>
            <select id="education" name="education" value={form.education} onChange={handleChange} className={`${inputClass} ${errors.education ? 'border-red-300' : ''}`}>
              <option value="">Select education</option>
              <option value="Secondary">Secondary</option>
              <option value="Diploma">Diploma</option>
              <option value="Bachelor\'s">Bachelor's</option>
              <option value="Master\'s">Master's</option>
              <option value="PhD">PhD</option>
            </select>
            {errors.education && <p className="mt-1 text-sm text-red-600">{errors.education}</p>}
          </div>

          <div>
            <label htmlFor="employment" className="text-sm font-medium text-slate-700">Employment Status</label>
            <select id="employment" name="employment" value={form.employment} onChange={handleChange} className={`${inputClass} ${errors.employment ? 'border-red-300' : ''}`}>
              <option value="">Select status</option>
              <option value="Employed">Employed</option>
              <option value="Self-employed">Self-employed</option>
              <option value="Student">Student</option>
              <option value="Unemployed">Unemployed</option>
            </select>
            {errors.employment && <p className="mt-1 text-sm text-red-600">{errors.employment}</p>}
          </div>

          <div>
            <label htmlFor="purpose" className="text-sm font-medium text-slate-700">Travel Purpose</label>
            <select id="purpose" name="purpose" value={form.purpose} onChange={handleChange} className={`${inputClass} ${errors.purpose ? 'border-red-300' : ''}`}>
              <option value="">Select purpose</option>
              <option value="Study">Study</option>
              <option value="Work">Work</option>
              <option value="Visit">Visit</option>
              <option value="Family">Family</option>
              <option value="Business">Business</option>
            </select>
            {errors.purpose && <p className="mt-1 text-sm text-red-600">{errors.purpose}</p>}
          </div>

          <div className="md:col-span-2">
            <label htmlFor="budget" className="text-sm font-medium text-slate-700">Budget</label>
            <select id="budget" name="budget" value={form.budget} onChange={handleChange} className={`${inputClass} ${errors.budget ? 'border-red-300' : ''}`}>
              <option value="">Select budget range</option>
              <option value="Below $5k">Below $5k</option>
              <option value="$5k - $15k">$5k - $15k</option>
              <option value="$15k - $35k">$15k - $35k</option>
              <option value="$35k+">$35k+</option>
            </select>
            {errors.budget && <p className="mt-1 text-sm text-red-600">{errors.budget}</p>}
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-2 sm:flex-row">
          <Button type="submit">Check Eligibility</Button>
          <Button type="button" variant="secondary" onClick={() => setForm(initialState)}>Reset</Button>
        </div>
      </form>

      {result && (
        <div className="mt-8 rounded-2xl border border-[#d4af37]/40 bg-[#f8f4ea] p-5 text-slate-800">
          <p className="text-lg font-semibold">{result}</p>
          <p className="mt-2 text-sm text-slate-700">This is a preliminary assessment and does not guarantee visa approval.</p>
        </div>
      )}
    </div>
  )
}
