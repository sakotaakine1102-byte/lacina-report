import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { CATEGORIES } from '../lib/categories'

export default function ReportForm({ user }) {
  const { categoryId } = useParams()
  const navigate = useNavigate()
  const category = CATEGORIES.find((c) => c.id === categoryId)

  const [fields, setFields] = useState({})
  const [photos, setPhotos] = useState([])
  const [photoConsent, setPhotoConsent] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)

  if (!category) return <div className="p-4">カテゴリが見つかりません</div>

  const handleField = (id, value) => {
    setFields((prev) => ({ ...prev, [id]: value }))
  }

  const handlePhotos = (e) => {
    const files = Array.from(e.target.files)
    setPhotos(files)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (photos.length > 0 && !photoConsent) {
      alert('写真掲載の同意にチェックを入れてください')
      return
    }
    setSubmitting(true)

    try {
      const photoUrls = []
      for (const file of photos) {
        const ext = file.name.split('.').pop()
        const path = `${user.id}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`
        const { error } = await supabase.storage.from('report-photos').upload(path, file)
        if (!error) {
          const { data } = supabase.storage.from('report-photos').getPublicUrl(path)
          photoUrls.push(data.publicUrl)
        }
      }

      const { error } = await supabase.from('reports').insert({
        user_id: user.id,
        user_email: user.email,
        category_id: category.id,
        category_label: category.label,
        fields,
        photo_urls: photoUrls,
        photo_consent: photoConsent,
        created_at: new Date().toISOString(),
      })

      if (error) throw error
      setDone(true)
    } catch (err) {
      alert('送信に失敗しました: ' + err.message)
    } finally {
      setSubmitting(false)
    }
  }

  if (done) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 text-center max-w-sm w-full">
          <div className="text-5xl mb-4">✅</div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">送信完了！</h2>
          <p className="text-gray-500 text-sm mb-6">報告を受け付けました</p>
          <button
            onClick={() => navigate('/')}
            className="w-full bg-blue-600 text-white rounded-xl py-3 font-medium"
          >
            トップに戻る
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center gap-3">
        <button onClick={() => navigate('/')} className="text-gray-500 text-2xl leading-none">←</button>
        <div>
          <span className={`inline-block text-xs font-medium px-2 py-0.5 rounded-full ${category.color}`}>
            {category.label}
          </span>
          <h1 className="text-base font-bold text-gray-900">報告フォーム</h1>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-4 max-w-lg mx-auto space-y-4 pb-8">
        {category.fields.map((field) => (
          <div key={field.id}>
            <label className="block text-sm font-medium text-gray-700 mb-1">{field.label}</label>
            {field.type === 'textarea' ? (
              <textarea
                className="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                rows={3}
                placeholder={field.placeholder}
                value={fields[field.id] || ''}
                onChange={(e) => handleField(field.id, e.target.value)}
              />
            ) : (
              <input
                type="text"
                className="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder={field.placeholder}
                value={fields[field.id] || ''}
                onChange={(e) => handleField(field.id, e.target.value)}
              />
            )}
          </div>
        ))}

        <div className="border border-gray-200 rounded-xl p-4 bg-white">
          <label className="block text-sm font-medium text-gray-700 mb-2">📷 写真（任意・複数可）</label>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handlePhotos}
            className="w-full text-sm text-gray-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-blue-50 file:text-blue-700 file:text-sm"
          />
          {photos.length > 0 && (
            <div className="mt-3">
              <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-lg p-3 mb-3">
                この写真は広報に使用します。写真加工もしくは写真掲載許可のほど、よろしくお願いします。
              </p>
              <label className="flex items-start gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={photoConsent}
                  onChange={(e) => setPhotoConsent(e.target.checked)}
                  className="mt-0.5 w-4 h-4 accent-blue-600"
                />
                <span className="text-sm text-gray-700">写真の広報利用に同意します</span>
              </label>
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-blue-600 text-white rounded-xl py-3 font-medium disabled:opacity-50 active:scale-95 transition-transform"
        >
          {submitting ? '送信中...' : '報告を送信する'}
        </button>
      </form>
    </div>
  )
}
