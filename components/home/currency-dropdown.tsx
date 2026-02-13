"use client"

import { useState } from "react"
import { Check, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"

interface Currency {
  code: string
  name: string
  flag: string
}

const currencies: Currency[] = [
  { code: "SEK", name: "Sweden", flag: "🇸🇪" },
  { code: "KES", name: "Kenya", flag: "🇰🇪" },
  { code: "ETB", name: "Ethiopia", flag: "🇪🇹" },
  { code: "DJF", name: "Djibouti", flag: "🇩🇯" },
  { code: "SOS", name: "Somalia", flag: "🇸🇴" },
  { code: "UGX", name: "Uganda", flag: "🇺🇬" },
  { code: "TZS", name: "Tanzania", flag: "🇹🇿" },
  { code: "GHS", name: "Ghana", flag: "🇬🇭" },
  { code: "NGN", name: "Nigeria", flag: "🇳🇬" },
  { code: "ZMW", name: "Zambia", flag: "🇿🇲" },
  { code: "RWF", name: "Rwanda", flag: "🇷🇼" },
  { code: "XOF", name: "Senegal", flag: "🇸🇳" },
  { code: "EUR", name: "Europe", flag: "🇪🇺" },
  { code: "USD", name: "United States", flag: "🇺🇸" },
  { code: "GBP", name: "United Kingdom", flag: "🇬🇧" },
]

interface CurrencyDropdownProps {
  value: string
  onValueChange: (value: string) => void
  variant?: "dark" | "light"
}

export function CurrencyDropdown({ value, onValueChange, variant = "dark" }: CurrencyDropdownProps) {
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState("")

  const selectedCurrency = currencies.find((c) => c.code === value)

  const filteredCurrencies = currencies.filter(
    (currency) =>
      currency.name.toLowerCase().includes(search.toLowerCase()) ||
      currency.code.toLowerCase().includes(search.toLowerCase()),
  )

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          role="combobox"
          aria-expanded={open}
          className={cn(
            "justify-between font-semibold rounded-xl px-4 py-2 h-auto focus:ring-0",
            variant === "dark"
              ? "bg-slate-900 text-white hover:bg-slate-800 border-0"
              : "bg-white border-2 border-slate-200 hover:bg-slate-50",
          )}
        >
          <span className="flex items-center gap-2">
            <span className="text-2xl">{selectedCurrency?.flag}</span>
            <span>{value}</span>
          </span>
          <svg className="ml-2 h-4 w-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[400px] p-0" align="end">
        <div className="p-4 border-b">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              placeholder="Enter a country or currency"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 border-slate-200 focus-visible:ring-teal-600"
            />
          </div>
        </div>
        <div className="max-h-[300px] overflow-y-auto">
          {filteredCurrencies.length === 0 && (
            <div className="py-6 text-center text-sm text-slate-500">No currency found.</div>
          )}
          {filteredCurrencies.map((currency) => (
            <button
              key={currency.code}
              onClick={() => {
                onValueChange(currency.code)
                setOpen(false)
                setSearch("")
              }}
              className="w-full flex items-center justify-between px-4 py-3 hover:bg-slate-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{currency.flag}</span>
                <div className="text-left">
                  <div className="font-medium text-slate-900">{currency.name}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold text-slate-600">{currency.code}</span>
                {value === currency.code && <Check className="h-4 w-4 text-teal-600" />}
              </div>
            </button>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  )
}
