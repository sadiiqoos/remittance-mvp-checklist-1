type CorridorLike =
  | string
  | {
      from_currency?: string
      to_currency?: string
      source_currency?: string
      target_currency?: string
      fromCurrency?: string
      toCurrency?: string
    }

function extractCurrencies(input: CorridorLike): { from: string; to: string } {
  if (typeof input === "string") {
    const parts = input.split(/[-_/]/).map((s) => s.trim().toUpperCase())
    if (parts.length >= 2) return { from: parts[0], to: parts[1] }
    return { from: input.toUpperCase(), to: input.toUpperCase() }
  }

  const from =
    input.from_currency ??
    input.source_currency ??
    input.fromCurrency ??
    ""

  const to =
    input.to_currency ??
    input.target_currency ??
    input.toCurrency ??
    ""

  return { from: (from || "").toUpperCase(), to: (to || "").toUpperCase() }
}

export type CorridorData = {
  from_currency: string
  to_currency: string
  // These fields match your transaction.ts usage:
  base_fee_sek: number
}

export async function getCorridorData(
  corridorOrFrom: CorridorLike,
  toCurrency?: string
): Promise<CorridorData> {
  // Support (from, to)
  if (typeof corridorOrFrom === "string" && typeof toCurrency === "string") {
    const from = corridorOrFrom.toUpperCase()
    const to = toCurrency.toUpperCase()
    return { from_currency: from, to_currency: to, base_fee_sek: 0 }
  }

  // Support (corridor)
  const { from, to } = extractCurrencies(corridorOrFrom)
  return { from_currency: from || "USD", to_currency: to || "USD", base_fee_sek: 0 }
}
