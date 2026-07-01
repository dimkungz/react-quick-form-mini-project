import MovieSurveyForm from './components/MovieSurveyForm'
import MovieSurveyHeader from './components/MovieSurveyHeader'

function App() {
  return (
    <div className="flex min-h-svh items-center justify-center bg-gray-100 px-4 py-10">
      <div className="w-full max-w-2xl overflow-hidden rounded-b-lg bg-white shadow-lg">
        <MovieSurveyHeader />
        <MovieSurveyForm />
      </div>
    </div>
  )
}

export default App
