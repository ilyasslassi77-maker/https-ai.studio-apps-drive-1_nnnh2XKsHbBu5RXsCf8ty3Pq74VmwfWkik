'use client'

import { useState, useEffect } from 'react'

export default function Notifications({ match }) {
  const [notifications, setNotifications] = useState([])

  useEffect(() => {
    if (match && match.status === 'live') {
      // Simulate real-time notifications
      const events = [
        'هدف! بنزيما يسجل لريال مدريد',
        'تبديل: خروج كروس ودخول فالفيردي',
        'ركلة حرة لبرشلونة',
        'إنذار لميسي',
        'هدف! ميسي يتعادل لبرشلونة'
      ]

      const interval = setInterval(() => {
        const randomEvent = events[Math.floor(Math.random() * events.length)]
        const notification = {
          id: Date.now(),
          message: randomEvent,
          time: new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' }),
          type: randomEvent.includes('هدف') ? 'goal' : 'event'
        }
        setNotifications(prev => [notification, ...prev.slice(0, 4)])
      }, 15000)

      return () => clearInterval(interval)
    }
  }, [match])

  if (!match || notifications.length === 0) return null

  return (
    <div className="fixed top-4 left-4 z-50 space-y-2">
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className={`p-3 rounded-lg shadow-lg max-w-sm ${
            notification.type === 'goal'
              ? 'bg-red-600 text-white'
              : 'bg-blue-600 text-white'
          }`}
        >
          <div className="flex justify-between items-start">
            <div>
              <p className="font-semibold">{notification.message}</p>
              <p className="text-sm opacity-75">{notification.time}</p>
            </div>
            <button
              onClick={() => setNotifications(prev => prev.filter(n => n.id !== notification.id))}
              className="ml-2 text-white opacity-75 hover:opacity-100"
            >
              ×
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}