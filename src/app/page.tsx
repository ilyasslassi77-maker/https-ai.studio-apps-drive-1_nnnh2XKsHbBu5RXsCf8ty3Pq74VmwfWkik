'use client'

import { useState } from 'react'
import MatchSchedule from '@/components/MatchSchedule'
import VideoPlayer from '@/components/VideoPlayer'
import StatsAndLineups from '@/components/StatsAndLineups'
import ChatInterface from '@/components/ChatInterface'
import Notifications from '@/components/Notifications'

export default function Home() {
  const [selectedMatch, setSelectedMatch] = useState(null)

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4">
      <header className="mb-6">
        <h1 className="text-3xl font-bold text-center mb-2">منصة البث الرياضي</h1>
        <p className="text-center text-gray-300">شاهد مبارياتك المفضلة بجودة عالية</p>
      </header>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <VideoPlayer match={selectedMatch} />
          <StatsAndLineups match={selectedMatch} />
        </div>

        <div className="space-y-6">
          <MatchSchedule onMatchSelect={setSelectedMatch} />
          <ChatInterface match={selectedMatch} />
        </div>
      </div>

      <Notifications match={selectedMatch} />
    </div>
  )
}