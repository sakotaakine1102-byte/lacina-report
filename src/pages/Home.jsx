import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { CATEGORIES } from '../lib/categories'

export default function Home({ user }) {
  const navigate = useNavigate()
  const [loggingOut, setLoggingOut] = useState(false)
  const [recentReports, setRecentReports] = useState([])

  const handleLogout = async () => {
    setLoggingOut(true)
    await supabase.auth.signOut()
  }

  useEffect(() => {
    supabase
      .from('reports')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(5)
      .then(({ data }) => setRecentReports(data || []))
  }, [])

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-gray-900">LACINA 報告</h1>
          <p className="text-xs text-gray-500">{user?.email}</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => navigate('/admin')}
            className="text-xs text-gray-500 border border-gray-300 rounded-lg px-3 py-1.5"
          >
            管理者
          </button>
          <button
            onClick={handleLogout}
            disabled={loggingOut}
            className="text-xs text-red-500 border border-red-200 rounded-lg px-3 py-1.5"
          >
            ログアウト
          </button>
        </div>
      </div>

      <div className="p-4 max-w-lg mx-auto">
        <p className="text-gray-600 text-sm mb-4">報告するカテゴリを選んでください</p>
        <div className="grid grid-cols-2 gap-3 mb-6">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => navigate(`/report/${cat.id}`)}
              className="bg-white border border-gray-200 rounded-xl p-4 text-left hover:shadow-md active:scale-95 transition-all"
            >
              <span className={`inline-block text-xs font-medium px-2 py-0.5 rounded-full mb-2 ${cat.color}`}>
                {cat.label}
              </span>
              <p className="text-xs text-gray-500 mt-1">
                {cat.fields.length}項目
              </p>
            </button>
          ))}
        </div>

        {recentReports.length > 0 && (
          <div>
            <h2 className="text-sm font-semibold text-gray-700 mb-3">最近の報告</h2>
            <div className="space-y-2">
              {recentReports.map((report) => {
                const cat = CATEGORIES.find((c) => c.id === report.category_id)
                const firstField = report.fields ? Object.values(report.fields).find(v => v) : null
                return (
                  <div key={report.id} className="bg-white border border-gray-200 rounded-xl p-3 flex items-center gap-3">
                    {report.photo_urls?.length > 0 && (
                      <img
                        src={report.photo_urls[0]}
                        alt="写真"
                        className="w-12 h-12 object-cover rounded-lg flex-shrink-0"
                      />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${cat?.color || 'bg-gray-100 text-gray-700'}`}>
                          {report.category_label}
                        </span>
                        <span className="text-xs text-gray-400">
                          {new Date(report.created_at).toLocaleDateString('ja-JP')}
                        </span>
                      </div>
                      {firstField && (
                        <p className="text-xs text-gray-600 truncate">{firstField}</p>
                      )}
                      <p className="text-xs text-gray-400 truncate">{report.user_email}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
