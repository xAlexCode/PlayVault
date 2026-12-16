import { useEffect, useState } from 'react'
import type { Game, Status } from '../types'
import { useSearchParams } from 'react-router'
import GameCard from '../components/GameCard'
import StatusFilter from '../components/StatusFilter'
import { getGames } from '../utils/games'

const GamePage = () => {
  const [games, setGames] = useState<Game[]>([])
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(true)
  const [searchParams, setSearchParams] = useSearchParams() //useSearchParams is like useState but for URL parameters, where the values adress is (/games?status=playing
  const status = searchParams.get('status') as Status | null // null, no filter (All)

  useEffect(() => { 
     const fetchGames = async () => {
      setLoading(true) // show loading when switching filters
      setMessage('') // clear any previous messages
      try {
        const data = await getGames(status) // fetches games with or without filter, extracted for testing
        setGames(data)
      } catch {
        setMessage('Could not load games. Is the API running?')
      } finally {
        setLoading(false)
      }
    }
    fetchGames()
  }, [status]) // Re-fetch games when the status filter changes

  const handleFilterChange = (newStatus: Status | null) => { // Runs when a filterbutton is clicked, it changes the adress and when the adress changes the status changes and the list re-renders. 
    if (newStatus) {
        setSearchParams({ status: newStatus })
    } else {
        setSearchParams({})
    }
  }

  return (
    <section>
        <h1>Games</h1>
         <StatusFilter status={status} onChange={handleFilterChange} />
        {loading && <p>Loading games...</p>}
        {message && <p>{message}</p>}
        {!loading && !message && games.length === 0 && <p>No games found...</p>}
        <div className='game-list'>
        {games.map((game) => (
            <GameCard 
                key={game.id} 
                game={game} 
            />
        ))}
        </div>
    </section>
  )
}

export default GamePage