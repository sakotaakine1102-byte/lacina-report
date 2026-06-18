import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { ADMIN_PASSWORD, CATEGORIES } from '../lib/categories'

export default function Admin() {
  const navigate = useNavigate()
  const [authed, setAuthed] = useState(false)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(false)
  const [filter, setFilter] = useState('all')

  const handleLogin = (e) => {
    e.preventDefault()
    if (password === ADMIN_PASSWORD) {
      setAuthed(true)
      setError('')
    } else {
      setError('パスワードが違います')
    }
  }

  useEffect(() => {
    if (!authed) return
    setLoading(true)
    supabase
      .from('reports')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        setReports(data || [])
        setLoading(false)
      })
  }, [authed])

  const filtered = filter === 'all' ? reports : reports.filter((r) => r.category_id === filter)

  const handleDownload = async (url, filename) => {
    const res = await fetch(url)
    const blob = await res.blob()
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = filename || 'photo.jpg'
    a.click()
    URL.revokeObjectURL(a.href)
  }

  if (!authed) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 w-full max-w-sm">
          <button onClick={() => navigate('/')} className="text-gray-400 text-sm mb-4">← 戻る</button>
          <h1 className="text-xl font-bold text-gray-900 mb-6">管理者ログイン</h1>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              placeholder="パスワード"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-300 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {error && <p className="text-red-500 text-xs">{error}</p>}
            <button
              type="submit"
              className="w-full bg-blue-600 text-white rounded-xl py-3 font-medium"
            >
              ログイン
            </button>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/')} className="text-gray-500 text-2xl leading-none">←</button>
          <h1 className="text-lg font-bold text-gray-900">管理者ページ</h1>
        </div>
        <span className="text-xs text-gray-400">{reports.length}件</span>
      </div>

      <div className="p-4 max-w-2xl mx-auto">
        <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
          <button
            onClick={() => setFilter('all')}
            className={`flex-shrink-0 text-xs px-3 py-1.5 rounded-full border font-medium ${filter === 'all' ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-600 border-gray-300'}`}
          >
            すべて
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`flex-shrink-0 text-xs px-3 py-1.5 rounded-full border font-medium ${filter === cat.id ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-600 border-gray-300'}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {loading && <p className="text-center text-gray-400 py-8">読み込み中...</p>}

        <div className="space-y-3">
          {filtered.map((report) => {
            const cat = CATEGORIES.find((c) => c.id === report.category_id)
            return (
              <div key={report.id} className="bg-white border border-gray-200 rounded-xl p-4">
                <div className="flex items-start justify-between mb-2">
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${cat?.color || 'bg-gray-100 text-gray-700'}`}>
                    {report.category_label}
                  </span>
                  <span className="text-xs text-gray-400">
                    {new Date(report.created_at).toLocaleDateString('ja-JP')}
                  </span>
                </div>
                <p className="text-xs text-gray-500 mb-2">{report.user_email}</p>

                {report.fields && Object.entries(report.fields).map(([key, value]) => {
                  if (!value) return null
                  const fieldDef = cat?.fields.find((f) => f.id === key)
                  return (
                    <div key={key} className="mb-1.5">
                      <span className="text-xs font-medium text-gray-600">{fieldDef?.label || key}：</span>
                      <span className="text-xs text-gray-800">{value}</span>
                    </div>
                  )
                })}

                {report.photo_urls?.length > 0 && (
                  <div className="mt-3">
                    <p className="text-xs font-medium text-gray-600 mb-2">📷 写真</p>
                    <div className="flex flex-wrap gap-2">
                      {report.photo_urls.map((url, i) => (
                        <div key={i} className="relative">
                          <img
                            src={url}
                            alt={`写真${i + 1}`}
                            className="w-40 h-40 object-cover rounded-lg"
                          />
                          <button
                            onClick={() => handleDownload(url, `lacina-${report.id}-${i + 1}.jpg`)}
                            className="absolute bottom-0 right-0 bg-blue-600 text-white text-xs rounded-bl-lg rounded-tr-lg px-1.5 py-0.5"
                          >
                            DL
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
          {!loading && filtered.length === 0 && (
            <p className="text-center text-gray-400 py-8">報告がありません</p>
          )}
        </div>
      </div>
    </div>
  )
}
