import { RotateCcw, Send } from 'lucide-react'

export default function FormActions({ onReset }) {
  return (
    <div className="mt-8 flex items-center justify-between border-t border-gray-200 pt-6">
      <button
        type="button"
        onClick={onReset}
        className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
      >
        <RotateCcw className="h-4 w-4" aria-hidden="true" />
        รีเซ็ต
      </button>
      <button
        type="submit"
        className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-linear-to-r from-violet-600 to-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        ส่งแบบสำรวจ
      </button>
    </div>
  )
}
