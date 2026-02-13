export type Transaction = {
  id: string
  user_id?: string
  recipient_id?: string

  type?: TransactionType
  status: TransactionStatus

  // Reference / audit
  reference_number?: string
  reference?: string
  description?: string

  // Amounts
  source_amount?: number
  source_currency?: string
  destination_amount?: number
  destination_currency?: string

  // Fees & FX
  exchange_rate?: number
  exchange_rate_provider?: string
  transfer_fee?: number
  fx_margin?: number
  fee?: number
  total_cost?: number
  total_deducted_sek?: number

  // Routing / payout / compliance
  corridor?: unknown
  payout_method?: string
  partner_name?: string
  aml_check_status?: "pending" | "passed" | "failed"

  // Generic fallback
  amount?: number
  currency?: string

  created_at: string
  updated_at?: string

  // Allow extra fields without breaking builds
  [key: string]: unknown
}
