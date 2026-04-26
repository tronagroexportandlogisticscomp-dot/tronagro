import Link from "next/link";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-zinc-50">
      <header className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:px-6 md:flex-row md:items-center md:justify-between">
          
          {/* Logo + Title */}
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-black" />
            <div>
              <div className="text-sm font-medium text-zinc-800">Tronagro</div>
              <div className="font-semibold text-zinc-950">
                Admin Dashboard
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex flex-wrap items-center gap-3 text-sm font-medium sm:gap-4">
            <Link className="text-zinc-900 hover:text-black" href="/admin">
              Overview
            </Link>

            <Link className="text-zinc-900 hover:text-black" href="/admin/products">
              Products
            </Link>

            <Link className="text-zinc-900 hover:text-black" href="/admin/site-settings">
              Site Settings
            </Link>

            <Link className="text-zinc-900 hover:text-black" href="/admin/quotes">
              Quotes
            </Link>

            <Link className="text-zinc-900 hover:text-black" href="/admin/approvals">
              Approvals
            </Link>

            <Link className="text-zinc-900 hover:text-black" href="/admin/leadership">
              Leadership
            </Link>
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        {children}
      </div>
    </div>
  );
}