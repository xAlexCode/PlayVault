// Enhetstester, där funktionerna testas isolerat och inget mockas just här
import { describe, test, expect } from 'vitest'
import { buildGamesUrl, isTitleValid } from '../../utils/games'
import { API_URL } from '../../../config'

describe('isTitleValid', () => {

    // Normalfall där en titel ska godkännas
    test('returns true for a normal title', () => {
        const title = 'GTA VI'
        const result = isTitleValid(title)
        expect(result).toBe(true)
    })

    // Gränsfall tom inmatning ska inte godkännas
    test('returns false for an empty title', () => {
        expect(isTitleValid('')).toBe(false)
    })

    // Gränsfall en titel med bara mellanslag är i praktiken tom och ska inte godkännas
    test('returns false for a title with only spaces', () => {
        expect(isTitleValid('   ')).toBe(false)
    })

    // Gränsfall där en riktig titel med mellanslag runt om ska godkännas
    test('returns true for a title with space around it', () => {
        expect(isTitleValid('  GTA VI  ')).toBe(true)
    })

})

describe('buildGamesUrl', () => {

    // Normalfall utan status ska urlen hämta alla spel
    test('returns the url for all games when no status is given', () => {
        expect(buildGamesUrl(null)).toBe(`${API_URL}/games`)
    })

    // Normalfall med status ska filtret läggas till i urlen
    test('adds the status filter to the url', () => {
        expect(buildGamesUrl('playing')).toBe(`${API_URL}/games?status=playing`)
    })
})