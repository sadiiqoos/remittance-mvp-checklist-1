type CorridorLike =
  | string
  | {
      from_currency?: string
      to_currency?: string
      source_currency?: string
      target_currency?: string
      fromCurrency?: string
      toCurrency?: string
      destination_currency?: string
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
    input.destination_currency ??
    ""

  return { from: (from || "").toUpperCase(), to: (to || "").toUpperCase() }
}

export type ExchangeRateResult = {
  rate: number
  provider: string
  source_currency: string
  destination_currency: string
}

export async function getExchangeRate(
  corridorOrFrom: CorridorLike,
  toCurrency?: string
): Promise<ExchangeRateResult> {
  // Support (from, to)
  if (typeof corridorOrFrom === "string" && typeof toCurrency === "string") {
    const from = corridorOrFrom.toUpperCase()
    const to = toCurrency.toUpperCase()
    return {
      rate: from === to ? 1 : 1,
      provider: "mock",
      source_currency: from,
      destination_currency: to,
    }
  }

  // Support (corridor)
  const { from, to } = extractCurrencies(corridorOrFrom)
  const src = from || "SEK"
  const dst = to || "USD"

  return {
    rate: src === dst ? 1 : 1,
    provider: "mock",
    source_currency: src,
    destination_currency: dst,
  }
}
