"use client"

import { type ReactNode, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronRight, Menu, X, Home } from "lucide-react"
import { ExportButton } from "./export-button"

interface NavItem {
  title: string
  href: string
  children?: NavItem[]
}

const navigation: NavItem[] = [
  { title: "Home", href: "/" },
  { title: "System Architecture", href: "/architecture" },
  { title: "Components", href: "/components" },
  { title: "Daemons Overview", href: "/daemons" },
  { title: "Tools Overview", href: "/tools" },
  { title: "Capabilities", href: "/capabilities" },
  { title: "FIM Database", href: "/fim-database" },
  { title: "FIM Architecture", href: "/fim-architecture" },
  { title: "SysCollector Overview", href: "/syscollector" },
  { title: "SysCollector Database", href: "/syscollector-database" },
  { title: "SysCollector Architecture", href: "/syscollector-architecture" },
  { title: "Centralized Configuration", href: "/centralized-config" },
  { title: "Metrics", href: "/metrics" },
  { title: "Dashboard Workflow", href: "/dashboard-workflow" },
  { title: "Dashboard Integration", href: "/dashboard-integration" },
  { title: "Codebase Structure", href: "/codebase" },
  { title: "Installed Artifacts", href: "/artifacts" },
]

interface DocLayoutProps {
  children: ReactNode
  title: string
  breadcrumbs?: { label: string; href?: string }[]
}

export function DocLayout({ children, title, breadcrumbs }: DocLayoutProps) {
  const pathname = usePathname()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-50">
        <div className="px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <img src="/wazuh-logo.jpg" alt="Wazuh Logo" className="w-10 h-10 object-contain" />
            <span className="text-xl font-bold text-foreground">Wazuh Documentation</span>
          </Link>
          <div className="flex items-center gap-2">
            {pathname !== "/" && <ExportButton pageTitle={title} />}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 hover:bg-muted rounded-lg transition-colors"
              aria-label="Toggle menu"
            >
              {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={`
            fixed lg:sticky top-[73px] left-0 h-[calc(100vh-73px)] w-64 bg-sidebar border-r border-border
            overflow-y-auto transition-transform duration-300 z-40
            ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
          `}
        >
          <nav className="p-4 space-y-1">
            {navigation.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`
                    block px-4 py-2 rounded-lg text-sm font-medium transition-colors
                    ${isActive ? "bg-primary text-white" : "text-foreground hover:bg-sidebar-hover"}
                  `}
                >
                  {item.title}
                </Link>
              )
            })}
          </nav>
        </aside>

        {/* Overlay for mobile */}
        {sidebarOpen && (
          <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />
        )}

        {/* Main Content */}
        <main className="flex-1 min-w-0">
          <div className="max-w-5xl mx-auto px-6 py-8">
            {/* Breadcrumbs */}
            {breadcrumbs && (
              <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
                <Link href="/" className="hover:text-primary transition-colors">
                  <Home className="w-4 h-4" />
                </Link>
                {breadcrumbs.map((crumb, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <ChevronRight className="w-4 h-4" />
                    {crumb.href ? (
                      <Link href={crumb.href} className="hover:text-primary transition-colors">
                        {crumb.label}
                      </Link>
                    ) : (
                      <span className="text-foreground font-medium">{crumb.label}</span>
                    )}
                  </div>
                ))}
              </nav>
            )}

            {/* Page Title */}
            <h1 className="text-4xl font-bold text-foreground mb-8 text-balance">{title}</h1>

            {/* Content */}
            <div className="prose prose-slate max-w-none">{children}</div>
          </div>
        </main>
      </div>
    </div>
  )
}
