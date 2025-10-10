import Link from "next/link"
import {
  Shield,
  FileCode,
  Layers,
  Server,
  Wrench,
  Archive,
  Database,
  Settings,
  Activity,
  Zap,
  FileSearch,
  Cpu,
  Network,
  LayoutDashboard,
  Workflow,
} from "lucide-react"


export default function HomePage() {
  const sections = [
    {
      title: "System Architecture",
      description: "High-level system architecture diagram and component communication overview",
      icon: Layers,
      href: "/architecture",
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Components",
      description: "Functional diagram and detailed component descriptions for agent, server, and indexer",
      icon: Server,
      href: "/components",
      color: "bg-cyan-50 text-cyan-600",
    },
    {
      title: "Daemons Overview",
      description: "Complete reference of Wazuh daemons with descriptions and supported installations",
      icon: Shield,
      href: "/daemons",
      color: "bg-indigo-50 text-indigo-600",
    },
    {
      title: "Tools Overview",
      description: "Comprehensive guide to Wazuh tools and utilities for management and monitoring",
      icon: Wrench,
      href: "/tools",
      color: "bg-purple-50 text-purple-600",
    },
    {
      title: "Capabilities",
      description: "High-level overview of Wazuh capabilities including FIM, malware detection, and SCA",
      icon: Zap,
      href: "/capabilities",
      color: "bg-rose-50 text-rose-600",
    },
    {
      title: "FIM Database",
      description: "File Integrity Monitoring database structure with ER diagrams and synchronization flows",
      icon: Database,
      href: "/fim-database",
      color: "bg-teal-50 text-teal-600",
    },
    {
      title: "FIM Architecture",
      description: "Detailed FIM architecture with dual event system and synchronization protocol",
      icon: FileSearch,
      href: "/fim-architecture",
      color: "bg-violet-50 text-violet-600",
    },
    {
      title: "SysCollector Overview",
      description: "System inventory collection overview with sequence diagrams and workflows",
      icon: Cpu,
      href: "/syscollector",
      color: "bg-sky-50 text-sky-600",
    },
    {
      title: "SysCollector Database",
      description: "Complete database schema for system inventory including hardware, packages, and processes",
      icon: Database,
      href: "/syscollector-database",
      color: "bg-lime-50 text-lime-600",
    },
    {
      title: "SysCollector Architecture",
      description: "Detailed syscollector architecture with event flow and synchronization mechanisms",
      icon: Network,
      href: "/syscollector-architecture",
      color: "bg-fuchsia-50 text-fuchsia-600",
    },
    {
      title: "Centralized Configuration",
      description: "Overview of Wazuh centralized configuration management system",
      icon: Settings,
      href: "/centralized-config",
      color: "bg-orange-50 text-orange-600",
    },
    {
      title: "Metrics",
      description: "Wazuh metrics for remoted and analysisd components with detailed breakdowns",
      icon: Activity,
      href: "/metrics",
      color: "bg-pink-50 text-pink-600",
    },
    {
      title: "Dashboard Workflow",
      description: "User navigation flow, module selection, data fetching, and analyst decision workflows",
      icon: Workflow,
      href: "/dashboard-workflow",
      color: "bg-indigo-50 text-indigo-600",
    },
    {
      title: "Dashboard Integration",
      description: "Deployment runbook for integrating Kibana Dashboard with Wazuh Manager and Indexer",
      icon: LayoutDashboard,
      href: "/dashboard-integration",
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Codebase Structure",
      description: "Detailed folder structure and code organization of the Wazuh project",
      icon: FileCode,
      href: "/codebase",
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Installed Artifacts",
      description: "Reference guide for installed files, directories, and binaries on agent and manager",
      icon: Archive,
      href: "/artifacts",
      color: "bg-amber-50 text-amber-600",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="Wazuh Logo" className="h-8 w-15" />
            <h1 className="text-2xl font-bold text-foreground">Wazuh Documentation</h1>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/5 to-background border-b border-border">
        <div className="container mx-auto px-6 py-16">
          <div className="max-w-3xl">
            <h2 className="text-4xl font-bold text-foreground mb-4 text-balance">
              Comprehensive Wazuh Platform Documentation
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Explore detailed technical documentation covering architecture, components, daemons, tools, codebase
              structure, and more for the Wazuh security platform.
            </p>
          </div>
        </div>
      </section>

      {/* Documentation Sections */}
      <section className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sections.map((section) => {
            const Icon = section.icon
            return (
              <Link
                key={section.href}
                href={section.href}
                className="group block p-6 bg-card border border-border rounded-lg hover:border-primary hover:shadow-lg transition-all"
              >
                <div className={`w-12 h-12 rounded-lg ${section.color} flex items-center justify-center mb-4`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {section.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">{section.description}</p>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Quick Links */}
      <section className="bg-muted border-t border-border">
        <div className="container mx-auto px-6 py-12">
          <h3 className="text-2xl font-bold text-foreground mb-6">Quick Links</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link href="/architecture" className="text-primary hover:underline font-medium">
              → View System Architecture Diagram
            </Link>
            <Link href="/components" className="text-primary hover:underline font-medium">
              → Explore Wazuh Components
            </Link>
            <Link href="/daemons" className="text-primary hover:underline font-medium">
              → Browse Daemon Reference
            </Link>
            <Link href="/tools" className="text-primary hover:underline font-medium">
              → Discover Available Tools
            </Link>
            <Link href="/capabilities" className="text-primary hover:underline font-medium">
              → Learn About Wazuh Capabilities
            </Link>
            <Link href="/fim-database" className="text-primary hover:underline font-medium">
              → Explore FIM Database Structure
            </Link>
            <Link href="/fim-architecture" className="text-primary hover:underline font-medium">
              → Explore FIM Architecture
            </Link>
            <Link href="/syscollector" className="text-primary hover:underline font-medium">
              → Explore SysCollector Overview
            </Link>
            <Link href="/syscollector-database" className="text-primary hover:underline font-medium">
              → Explore SysCollector Database
            </Link>
            <Link href="/syscollector-architecture" className="text-primary hover:underline font-medium">
              → Explore SysCollector Architecture
            </Link>
            <Link href="/centralized-config" className="text-primary hover:underline font-medium">
              → Understand Centralized Configuration
            </Link>
            <Link href="/metrics" className="text-primary hover:underline font-medium">
              → Review Wazuh Metrics
            </Link>
            <Link href="/dashboard-workflow" className="text-primary hover:underline font-medium">
              → Explore Dashboard Workflow
            </Link>
            <Link href="/dashboard-integration" className="text-primary hover:underline font-medium">
              → Learn Dashboard Integration
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card">
        <div className="container mx-auto px-6 py-8">
          <p className="text-center text-muted-foreground">Wazuh Documentation • September 2025</p>
        </div>
      </footer>
    </div>
  )
}
