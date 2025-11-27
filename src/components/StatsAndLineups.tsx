'use client'

export default function StatsAndLineups({ match }) {
  if (!match) return null

  return (
    <div className="bg-gray-800 rounded-lg p-6 mb-6">
      <div className="flex space-x-4 mb-6">
        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          الإحصائيات
        </button>
        <button className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700">
          التشكيلة
        </button>
      </div>

      {match.stats && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-gray-700 p-4 rounded">
            <h3 className="text-lg font-semibold mb-2">الاستحواذ</h3>
            <div className="flex justify-between">
              <span>{match.homeTeam}: {match.stats.possession.split('-')[0]}</span>
              <span>{match.awayTeam}: {match.stats.possession.split('-')[1]}</span>
            </div>
            <div className="w-full bg-gray-600 rounded-full h-2 mt-2">
              <div className="bg-blue-600 h-2 rounded-full" style={{width: `${match.stats.possession.split('-')[0]}`}}></div>
            </div>
          </div>
          <div className="bg-gray-700 p-4 rounded">
            <h3 className="text-lg font-semibold mb-2">التسديدات</h3>
            <div className="flex justify-between">
              <span>{match.homeTeam}: {match.stats.shots.split('-')[0]}</span>
              <span>{match.awayTeam}: {match.stats.shots.split('-')[1]}</span>
            </div>
          </div>
          <div className="bg-gray-700 p-4 rounded">
            <h3 className="text-lg font-semibold mb-2">الركلات الحرة</h3>
            <div className="flex justify-between">
              <span>{match.homeTeam}: 8</span>
              <span>{match.awayTeam}: 12</span>
            </div>
          </div>
        </div>
      )}

      {match.lineups && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold mb-4">{match.homeTeam}</h3>
            <div className="space-y-2">
              {match.lineups.home.map((player, index) => (
                <div key={index} className="flex justify-between bg-gray-700 p-2 rounded">
                  <span>{player}</span>
                  <span className="text-gray-400">{index < 11 ? 'أساسي' : 'احتياطي'}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">{match.awayTeam}</h3>
            <div className="space-y-2">
              {match.lineups.away.map((player, index) => (
                <div key={index} className="flex justify-between bg-gray-700 p-2 rounded">
                  <span>{player}</span>
                  <span className="text-gray-400">{index < 11 ? 'أساسي' : 'احتياطي'}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}