import { Film } from 'lucide-react'

export default function MovieSurveyHeader() {
  return (
    <header className="flex items-center gap-3 bg-linear-to-r from-violet-600 to-indigo-600 px-6 py-5">
      <Film className="h-6 w-6 shrink-0 text-white" aria-hidden="true" />
      <h1 className="text-xl font-semibold text-white">Movie Survey</h1>
    </header>
  )
}
