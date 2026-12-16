// Integrationstester för getGames i src/utils/games.ts. Testar att getGames, buildGamesUrl och fetch fungerar tillsammans. Fetch mockas med vi.spyOn så att testerna inte går mot det riktiga API:et, och response.json mockas med vi.fn.
import { describe, test, expect, vi } from 'vitest'
import { getGames } from '../../utils/games'
import { API_URL } from '../../../config'
import type { Game } from '../../types'

// Påhittad testdata som mockade fetch skickar tillbaka
const mockGames: Game[] = [
    { id: '1', title: 'Red dead redemption 2', platform: 'PlayStation 4', status: 'want', rating: null, coverUrl: 'https://m.media-amazon.com/images/I/91O1SaLt5AL.jpg', notes: 'Heard it had good rating and graphics' },
    { id: '2', title: 'The Witcher 3', platform: 'Xbox Series X', status: 'completed', rating: 3, coverUrl: 'https://store-images.s-microsoft.com/image/apps.56.65858607118306853.9d88c0ab-61bd-406b-909b-8e70d50db8ad.0b2f67e1-85c0-430a-a2f0-bb40551338ec', notes: 'Pretty good game, story is a plus' }
]


describe('getGames', () => {

  // Lyckat anrop: spelen från API:et returneras och rätt URL används
    test('returns games from the API', async () => {
        const jsonMock = vi.fn().mockResolvedValue(mockGames)
        const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
            ok: true,
            json: jsonMock,
        } as unknown as Response)

        const games = await getGames(null)

        expect(fetchSpy).toHaveBeenCalledWith(`${API_URL}/games`)
        expect(jsonMock).toHaveBeenCalled()
        expect(games).toEqual(mockGames)

        fetchSpy.mockRestore() // återställer den riktiga fetch
    })

    // Tomt svar, apit har inga spel med denna status
    test('returns an empty list when there are no games', async () => {
        const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
            ok: true,
            json: () => Promise.resolve([]),
        } as Response)

        const games = await getGames('dropped')

        expect(fetchSpy).toHaveBeenCalledWith(`${API_URL}/games?status=dropped`)
        expect(games).toEqual([])

        fetchSpy.mockRestore() // återställer den riktiga fetch
    })

    // Server fel, apit svarar med 500 och getgames kastar ett fel
    test('throws an error when the API responds with an error', async () => {
        const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
            ok: false,
            status: 500,
            json: () => Promise.resolve({ error: 'Internal Server Error' }),
        } as Response)

        await expect(getGames(null)).rejects.toThrow('Failed to fetch games')
        fetchSpy.mockRestore()
    })
})