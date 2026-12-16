import { API_URL } from "../../config";
import type { Status } from "../types";


// Bygger URLen för att hämta spel med eller utan status
export function buildGamesUrl(status: Status | null): string {
  return status ? `${API_URL}/games?status=${status}` : `${API_URL}/games`
}

// Kontrollerar att en titel är giltlig innan ett spel sparas
export function isTitleValid(title: string): boolean {
  return title.trim().length > 0 // la till .trim() för att ta bort mellanslag i början och slutet
}

// Hämtar spel från apiet med eller utan statusfilter, samt kastar ett fel om apit svarar med ett fel
export async function getGames(status: Status | null) {
  const response = await fetch(buildGamesUrl(status))

  if (!response.ok) {
    throw new Error('Failed to fetch games')
  }
  return response.json();
}