'use client'

import { useState } from 'react'

const mockMatches = [
  {
    id: 1,
    homeTeam: 'ريال مدريد',
    awayTeam: 'برشلونة',
    time: '20:00',
    date: '2025-11-27',
    league: 'الدوري الإسباني',
    status: 'live',
    score: '2-1',
    stats: { possession: '55-45', shots: '12-8' },
    lineups: {
      home: ['كورتوا', 'كارفاخال', 'راموس', 'مارسيلو', 'كروس', 'مودريتش', 'إيسكو', 'بنزيما', 'رونالدو', 'فينيسيوس', 'أسينسيو'],
      away: ['تير شتيغن', 'ألبا', 'بيكيه', 'لينغليه', 'روبرتو', 'بوسكيتس', 'دي يونغ', 'ميسي', 'غريزمان', 'سواريز', 'ديمبيلي']
    }
  },
  {
    id: 2,
    homeTeam: 'مانشستر يونايتد',
    awayTeam: 'ليفربول',
    time: '22:00',
    date: '2025-11-27',
    league: 'الدوري الإنجليزي',
    status: 'upcoming',
    score: null,
    stats: null,
    lineups: null
  },
  {
    id: 3,
    homeTeam: 'بايرن ميونخ',
    awayTeam: 'دورتموند',
    time: '21:30',
    date: '2025-11-27',
    league: 'البوندسليغا',
    status: 'finished',
    score: '3-1',
    stats: { possession: '60-40', shots: '15-7' },
    lineups: {
      home: ['نوير', 'كيميتش', 'هوميلز', 'دافيز', 'غوريتزكا', 'مولر', 'ساني', 'كومان', 'ليفاندوفسكي', 'غnabry', 'موسيالا'],
      away: ['بوركي', 'بيتشيك', 'أكانجي', 'مور', 'ديلاني', 'فيتسل', 'سانشو', 'براندت', 'هالاند', 'رويس', 'ثورغان هازارد']
    }
  }
]

export default function MatchSchedule({ onMatchSelect }) {
  const [selectedMatchId, setSelectedMatchId] = useState(null)

  const handleMatchClick = (match) => {
    setSelectedMatchId(match.id)
    onMatchSelect(match)
  }

  return (
    <div className="bg-gray-800 rounded-lg p-6 mb-6">
      <h2 className="text-xl font-semibold mb-4 text-white">جدول المباريات</h2>
      <div className="space-y-4">
        {mockMatches.map((match) => (
          <div
            key={match.id}
            onClick={() => handleMatchClick(match)}
            className={`p-4 rounded-lg cursor-pointer transition-colors ${
              selectedMatchId === match.id
                ? 'bg-blue-600'
                : 'bg-gray-700 hover:bg-gray-600'
            }`}
          >
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-300">{match.league}</span>
              <span className={`text-sm px-2 py-1 rounded ${
                match.status === 'live' ? 'bg-red-500 text-white' :
                match.status === 'finished' ? 'bg-gray-500 text-white' :
                'bg-green-500 text-white'
              }`}>
                {match.status === 'live' ? 'مباشر' :
                 match.status === 'finished' ? 'انتهت' : 'قادمة'}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <div className="text-center flex-1">
                <p className="font-semibold">{match.homeTeam}</p>
                {match.score && <p className="text-2xl font-bold">{match.score.split('-')[0]}</p>}
              </div>
              <div className="text-center px-4">
                <p className="text-sm text-gray-300">{match.time}</p>
                {match.score && <p className="text-lg">-</p>}
              </div>
              <div className="text-center flex-1">
                <p className="font-semibold">{match.awayTeam}</p>
                {match.score && <p className="text-2xl font-bold">{match.score.split('-')[1]}</p>}
              </div>
            </div>
            {match.stats && (
              <div className="mt-2 text-sm text-gray-300">
                <p>الاستحواذ: {match.stats.possession}</p>
                <p>التسديدات: {match.stats.shots}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}