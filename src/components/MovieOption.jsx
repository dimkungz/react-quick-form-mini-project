export default function MovieOption({ movie, checked, onChange }) {
  const movieId = `${movie.title}-${movie.year}`

  return (
    <label htmlFor={movieId} className="flex cursor-pointer items-start gap-3">
      <input
        id={movieId}
        name="movie"
        type="radio"
        value={movieId}
        checked={checked}
        onChange={onChange}
        className="mt-1 h-4 w-4 shrink-0 accent-violet-600"
      />
      <span className="text-left">
        <span className="block text-sm font-medium text-gray-900">
          {movie.title} ({movie.year})
        </span>
        <span className="block text-sm text-gray-500">Director: {movie.director}</span>
      </span>
    </label>
  )
}
