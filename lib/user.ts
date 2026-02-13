import { getMockUser } from "@/lib/mock-data"
import type { User } from "@/lib/types"

// Temporary helper for MVP / mock mode.
// Replace later with real auth/session logic.
export async function getCurrentUser(): Promise<User> {
  return getMockUser()
}
