import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { CATEGORIES } from '../lib/categories'

export default function Home({ user }) {
  const navigate = useNavigate()
  const [loggingOut, setLoggingOut] = useState(false)

  const handleLogout = async () => {
    setLoggingOut(true)
    await supabase.auth.signOut()
  }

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
        <div className="grid grid-cols-2 gap-3">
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
      </div>
    </div>
  )
}
