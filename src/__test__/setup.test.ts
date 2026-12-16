// Uppstartstest för att kontrollera att Vitest fungerar.
import { test, expect } from 'vitest'

test('vitest is set up correctly', () => {
  // Arrange
  const a = 1
  const b = 2

  // Act
  const result = a + b

  // Assert
  expect(result).toBe(3)
})