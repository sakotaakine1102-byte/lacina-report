export const CATEGORIES = [
  {
    id: 'genmenseidо',
    label: '減免制度',
    color: 'bg-blue-100 text-blue-800',
    fields: [
      { id: 'month_report', label: '○月度報告', type: 'text', placeholder: '例：5月度報告' },
      { id: 'people_change', label: '人数増減', type: 'text', placeholder: '例：3人増' },
      { id: 'changes', label: '変化があれば', type: 'textarea', placeholder: '起こった変化など' },
      { id: 'other', label: 'その他', type: 'textarea', placeholder: 'その他お知らせなど' },
    ],
  },
  {
    id: 'shukudai_cafe',
    label: '宿題カフェ',
    color: 'bg-green-100 text-green-800',
    fields: [
      { id: 'this_month_food', label: '今月のごはん', type: 'textarea', placeholder: '今月提供したごはんについて' },
      { id: 'this_month_event', label: '今月のイベント', type: 'textarea', placeholder: '今月のイベントについて' },
      { id: 'volunteer', label: 'ボランティアさんについて', type: 'textarea', placeholder: 'ボランティアさんの様子など' },
      { id: 'other', label: 'その他', type: 'textarea', placeholder: 'その他お知らせなど' },
    ],
  },
  {
    id: 'juku',
    label: '塾',
    color: 'bg-yellow-100 text-yellow-800',
    fields: [
      { id: 'extra_purchase', label: '助成金以外の購入物があれば', type: 'textarea', placeholder: '助成金リスト以外で購入したものがあれば' },
      { id: 'teaching_materials', label: '教材費', type: 'text', placeholder: '例：テキスト代 ○○円' },
      { id: 'other', label: 'その他', type: 'textarea', placeholder: 'その他お知らせなど' },
    ],
  },
  {
    id: 'yonayona',
    label: 'よなよな',
    color: 'bg-purple-100 text-purple-800',
    fields: [
      { id: 'money_usage', label: '何にお金を使いましたか', type: 'textarea', placeholder: '使途の詳細' },
      { id: 'event', label: 'イベント', type: 'textarea', placeholder: 'イベントについて' },
      { id: 'other', label: 'その他', type: 'textarea', placeholder: 'その他お知らせなど' },
    ],
  },
  {
    id: 'shokugyо_taiken',
    label: '職業体験',
    color: 'bg-orange-100 text-orange-800',
    fields: [
      { id: 'event_report', label: 'イベント報告', type: 'textarea', placeholder: 'イベントの様子など' },
      { id: 'announcement', label: '告知', type: 'textarea', placeholder: '今後の告知など' },
      { id: 'other', label: 'その他', type: 'textarea', placeholder: 'その他お知らせなど' },
    ],
  },
  {
    id: 'other',
    label: 'その他',
    color: 'bg-gray-100 text-gray-800',
    fields: [
      { id: 'title', label: 'タイトル（何についてですか？）', type: 'text', placeholder: '例：新しい取り組みについて' },
      { id: 'content', label: '内容', type: 'textarea', placeholder: '詳細を入力してください' },
    ],
  },
]

export const ADMIN_PASSWORD = 'lacina1001'
