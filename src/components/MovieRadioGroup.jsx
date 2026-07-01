import { movies } from '../data/movies'
import MovieOption from './MovieOption'

export default function MovieRadioGroup({ value, onChange, error }) {
  return (
    <fieldset>
      <legend className="mb-3 text-sm font-semibold text-gray-900">
        เลือกหนังที่คุณชอบ <span className="text-red-500">*</span>
      </legend>
      <div
        className={
          error ? 'space-y-4 rounded-lg border border-red-500 p-4' : 'space-y-4'
        }
      >
        {movies.map((movie) => {
          const movieId = `${movie.title}-${movie.year}`
          return (
            <MovieOption
              key={movieId}
              movie={movie}
              checked={value === movieId}
              onChange={onChange}
            />
          )
        })}
      </div>
      {error && <p className="mt-1.5 text-sm text-red-500">{error}</p>}
    </fieldset>
  )
}
