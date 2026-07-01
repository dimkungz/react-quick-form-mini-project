import { CircleCheck, RefreshCw } from 'lucide-react'
import { movies } from '../data/movies'

function getMovieTitle(movieId) {
  const movie = movies.find((m) => `${m.title}-${m.year}` === movieId)
  return movie?.title ?? movieId
}

export default function SurveySuccess({ data, onNewSurvey }) {
  const hasComment = data.comments.trim().length > 0

  return (
    <div className="px-6 py-6">
      <div className="rounded-lg border border-green-200 bg-green-50 p-5">
        <div className="mb-4 flex items-center gap-2 text-green-700">
          <CircleCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
          <p className="font-semibold">ส่งแบบสำรวจสำเร็จ!</p>
        </div>

        <div className="space-y-2 text-sm">
          <p className="text-gray-700">
            <span className="font-medium text-gray-500">ชื่อ:</span> {data.name}
          </p>
          <p className="text-gray-700">
            <span className="font-medium text-gray-500">อีเมล:</span> {data.email}
          </p>
          <p className="text-gray-700">
            <span className="font-medium text-gray-500">หนังที่เลือก:</span>{' '}
            <span className="font-medium text-violet-600">{getMovieTitle(data.movie)}</span>
          </p>
        </div>

        {hasComment && (
          <div className="mt-4 border-t border-green-200 pt-4">
            <p className="mb-2 text-sm font-medium text-gray-500">ความคิดเห็น:</p>
            <div className="rounded-lg bg-white px-4 py-3 text-sm text-gray-700">
              {data.comments}
            </div>
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={onNewSurvey}
        className="mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-gray-900 px-5 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
      >
        <RefreshCw className="h-4 w-4" aria-hidden="true" />
        ทำแบบสำรวจใหม่
      </button>
    </div>
  )
}
