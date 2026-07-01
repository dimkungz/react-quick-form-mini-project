const textareaClassName =
  'w-full resize-y rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20'

export default function CommentsField({ value, onChange }) {
  return (
    <div>
      <label htmlFor="comments" className="mb-2 block text-sm font-semibold text-gray-900">
        ความคิดเห็นเกี่ยวกับหนัง
      </label>
      <textarea
        id="comments"
        name="comments"
        rows={4}
        value={value}
        onChange={onChange}
        placeholder="พิมพ์ความคิดเห็นของคุณที่นี่..."
        className={textareaClassName}
      />
    </div>
  )
}
