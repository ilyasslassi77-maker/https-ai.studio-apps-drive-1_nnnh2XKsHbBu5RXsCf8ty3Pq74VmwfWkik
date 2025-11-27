'use client'

import { useState, useEffect } from 'react'

const mockMessages = [
  { id: 1, user: 'أحمد', message: 'مباراة رائعة!', time: '20:05' },
  { id: 2, user: 'سارة', message: 'هدف جميل من بنزيما', time: '20:07' },
  { id: 3, user: 'محمد', message: 'الاستحواذ لريال مدريد 60%', time: '20:10' },
  { id: 4, user: 'فاطمة', message: 'تشكيلة قوية اليوم', time: '20:12' },
]

export default function ChatInterface({ match }) {
  const [messages, setMessages] = useState(mockMessages)
  const [newMessage, setNewMessage] = useState('')

  useEffect(() => {
    // Simulate real-time messages
    const interval = setInterval(() => {
      const newMsg = {
        id: messages.length + 1,
        user: ['علي', 'نور', 'خالد', 'لينا'][Math.floor(Math.random() * 4)],
        message: ['هدف!', 'ركلة حرة', 'تبديل', 'صفرة النهاية'][Math.floor(Math.random() * 4)],
        time: new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' })
      }
      setMessages(prev => [...prev.slice(-9), newMsg])
    }, 10000)

    return () => clearInterval(interval)
  }, [messages])

  const sendMessage = () => {
    if (newMessage.trim()) {
      const message = {
        id: messages.length + 1,
        user: 'أنت',
        message: newMessage,
        time: new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' })
      }
      setMessages(prev => [...prev, message])
      setNewMessage('')
    }
  }

  if (!match) return null

  return (
    <div className="bg-gray-800 rounded-lg p-4 mb-6">
      <h3 className="text-lg font-semibold mb-4">الدردشة والتعليقات</h3>

      <div className="h-64 overflow-y-auto mb-4 space-y-2">
        {messages.map((msg) => (
          <div key={msg.id} className="bg-gray-700 p-2 rounded">
            <div className="flex justify-between items-center mb-1">
              <span className="font-semibold text-blue-400">{msg.user}</span>
              <span className="text-xs text-gray-400">{msg.time}</span>
            </div>
            <p className="text-sm">{msg.message}</p>
          </div>
        ))}
      </div>

      <div className="flex space-x-2">
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
          placeholder="اكتب تعليقك..."
          className="flex-1 bg-gray-700 text-white px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={sendMessage}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          إرسال
        </button>
      </div>
    </div>
  )
}