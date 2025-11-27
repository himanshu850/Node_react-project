
import React, { useEffect, useState } from 'react'

type Msg = { role: 'user' | 'assistant' | 'system', content: string }

export default function Chat(){
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<Msg[]>(() => {
    try { const raw = localStorage.getItem('chat_history'); return raw ? JSON.parse(raw) : [] } catch { return [] }
  })
  const [loading, setLoading] = useState(false)

  useEffect(()=>{ localStorage.setItem('chat_history', JSON.stringify(history)) }, [history])

  async function send(){
    if (!input.trim()) return
    const newHist = [...history, { role: 'user', content: input }]
    setHistory(newHist)
    setInput('')
    setLoading(true)
    try{
      const res = await fetch('/api/chat', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newHist })
      })
      const data = await res.json()
      if (res.ok && data.assistant){
        setHistory(prev=>[...prev, data.assistant])
      } else {
        setHistory(prev=>[...prev, { role: 'assistant', content: 'Error: could not get response' }])
      }
    }catch(err){
      setHistory(prev=>[...prev, { role: 'assistant', content: 'Network error' }])
    } finally { setLoading(false) }
  }

  function clear(){ setHistory([]); localStorage.removeItem('chat_history') }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-semibold">Chat</h2>
        <div className="flex gap-2">
          <button onClick={clear} className="px-3 py-1 rounded bg-red-100 text-red-700">Clear</button>
        </div>
      </div>

      <div className="space-y-3 mb-4">
        {history.map((m, i) => (
          <div key={i} className={`p-3 rounded ${m.role === 'user' ? 'bg-blue-50 self-end' : 'bg-gray-100'}`}>
            <div className="text-sm text-gray-600">{m.role}</div>
            <div className="mt-1 whitespace-pre-wrap">{m.content}</div>
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <input value={input} onChange={e=>setInput(e.target.value)} className="flex-1 p-2 border rounded" placeholder="Type a message..." />
        <button onClick={send} disabled={loading} className="px-4 py-2 bg-blue-600 text-white rounded">{loading ? 'Sending...' : 'Send'}</button>
      </div>
    </div>
  )
}