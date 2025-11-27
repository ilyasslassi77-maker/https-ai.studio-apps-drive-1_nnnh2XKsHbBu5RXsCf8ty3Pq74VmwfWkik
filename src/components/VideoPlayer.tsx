'use client'

import { useState } from 'react'
import ReactPlayer from 'react-player'

export default function VideoPlayer({ match, isFloating = false }) {
  const [quality, setQuality] = useState('HD')
  const [isFloatingPlayer, setIsFloatingPlayer] = useState(isFloating)

  // Mock video URLs - in real app, these would be actual streaming URLs
  const videoUrls = {
    low: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    HD: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    '4K': 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4'
  }

  if (!match) return null

  const playerClass = isFloatingPlayer
    ? 'fixed bottom-4 right-4 w-80 h-48 z-40 rounded-lg overflow-hidden shadow-2xl'
    : 'w-full h-96 rounded-lg overflow-hidden'

  return (
    <div className={`bg-gray-800 rounded-lg p-4 mb-6 ${isFloatingPlayer ? 'relative' : ''}`}>
      {!isFloatingPlayer && (
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">البث المباشر</h3>
          <div className="flex space-x-2">
            <select
              value={quality}
              onChange={(e) => setQuality(e.target.value)}
              className="bg-gray-700 text-white px-3 py-1 rounded"
            >
              <option value="low">ضعيف</option>
              <option value="HD">HD</option>
              <option value="4K">4K</option>
            </select>
            <button
              onClick={() => setIsFloatingPlayer(true)}
              className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
            >
              مشغل عائم
            </button>
          </div>
        </div>
      )}

      <div className={playerClass}>
        {isFloatingPlayer && (
          <div className="absolute top-2 right-2 z-10 flex space-x-2">
            <button
              onClick={() => setIsFloatingPlayer(false)}
              className="bg-black bg-opacity-50 text-white px-2 py-1 rounded text-sm"
            >
              إغلاق
            </button>
          </div>
        )}
        <ReactPlayer
          url={videoUrls[quality]}
          width="100%"
          height="100%"
          controls={true}
          playing={true}
          config={{
            file: {
              attributes: {
                crossOrigin: 'anonymous',
              },
            },
          }}
        />
      </div>

      {!isFloatingPlayer && (
        <div className="mt-4 flex justify-center space-x-4">
          <button className="bg-gray-700 text-white px-4 py-2 rounded hover:bg-gray-600">
            ملخصات
          </button>
          <button className="bg-gray-700 text-white px-4 py-2 rounded hover:bg-gray-600">
            إعادة المباراة
          </button>
          <button className="bg-gray-700 text-white px-4 py-2 rounded hover:bg-gray-600">
            البث على التلفاز
          </button>
        </div>
      )}
    </div>
  )
}