import { useState } from 'react'
import CommentsField from './CommentsField'
import FormActions from './FormActions'
import FormInput from './FormInput'
import MovieRadioGroup from './MovieRadioGroup'
import SurveySuccess from './SurveySuccess'

const initialForm = {
  name: '',
  email: '',
  movie: '',
  comments: '',
}

const initialErrors = {
  name: '',
  email: '',
  movie: '',
}

function validate(form) {
  const errors = {}

  if (!form.name.trim()) {
    errors.name = 'โปรดใส่ชื่อของคุณ'
  }

  if (!form.email.trim()) {
    errors.email = 'โปรดใส่อีเมลของคุณ'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'รูปแบบอีเมลไม่ถูกต้อง'
  }

  if (!form.movie) {
    errors.movie = 'กรุณาเลือกหนังที่คุณชอบ'
  }

  return errors
}

export default function MovieSurveyForm() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState(initialErrors)
  const [submittedData, setSubmittedData] = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const handleReset = () => {
    setForm(initialForm)
    setErrors(initialErrors)
  }

  const handleNewSurvey = () => {
    setForm(initialForm)
    setErrors(initialErrors)
    setSubmittedData(null)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validate(form)

    if (Object.keys(validationErrors).length > 0) {
      setErrors((prev) => ({ ...prev, ...validationErrors }))
      return
    }

    setSubmittedData(form)
  }

  if (submittedData) {
    return <SurveySuccess data={submittedData} onNewSurvey={handleNewSurvey} />
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="px-6 py-6">
      <div className="space-y-6">
        <FormInput
          id="name"
          name="name"
          label="ชื่อ"
          required
          value={form.name}
          onChange={handleChange}
          placeholder="กรุณากรอกชื่อของคุณ"
          error={errors.name}
        />

        <FormInput
          id="email"
          name="email"
          label="อีเมล"
          type="email"
          required
          value={form.email}
          onChange={handleChange}
          placeholder="example@email.com"
          error={errors.email}
        />

        <MovieRadioGroup value={form.movie} onChange={handleChange} error={errors.movie} />

        <CommentsField value={form.comments} onChange={handleChange} />
      </div>

      <FormActions onReset={handleReset} />
    </form>
  )
}
