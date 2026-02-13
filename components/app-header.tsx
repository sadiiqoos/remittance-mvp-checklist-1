import Link from "next/link"
import { getCurrentUser } from "@/lib/auth"
import { UserMenu } from "@/components/auth/user-menu"
import { Button } from "@/components/ui/button"

export async function AppHeader() {
  const user = await getCurrentUser()

  return (
    <header className="border-b">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-xl font-bold">
            RemitSwift
          </Link>
          {user ? (
            <div className="flex items-center gap-6">
              <nav className="flex items-center gap-4">
                <Link href="/dashboard" className="text-sm font-medium hover:text-primary">
                  Dashboard
                </Link>
                <Link href="/send" className="text-sm font-medium hover:text-primary">
                  Send Money
                </Link>
                <Link href="/transactions" className="text-sm font-medium hover:text-primary">
                  Transactions
                </Link>
                <Link href="/recipients" className="text-sm font-medium hover:text-primary">
                  Recipients
                </Link>
                <Link href="/kyc" className="text-sm font-medium hover:text-primary">
                  KYC
                </Link>
              </nav>
              <UserMenu user={user} />
            </div>
          ) : (
            <Button asChild>
              <Link href="/login">Sign In</Link>
            </Button>
          )}
        </div>
      </div>
    </header>
  )
}
