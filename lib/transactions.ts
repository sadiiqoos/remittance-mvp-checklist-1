import { getMockTransactions as getMockTransactionsFromMockData } from "@/lib/mock-data"
import type { Transaction } from "@/lib/types"

export async function getMockTransactions(userId?: string): Promise<Transaction[]> {
  // If mock-data provides getMockTransactions, use it (with or without param).
  if (typeof getMockTransactionsFromMockData === "function") {
    // Some versions accept (userId), some accept no args.
    try {
      // @ts-expect-error - support both signatures
      return await getMockTransactionsFromMockData(userId)
    } catch {
      return await getMockTransactionsFromMockData()
    }
  }

  // Fallback to empty list
  return []
}
