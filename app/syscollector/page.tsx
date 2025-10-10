import { DocLayout } from "@/components/doc-layout"
import { ExpandableImage } from "@/components/expandable-image"

export default function SysCollectorPage() {
  return (
    <DocLayout title="Wazuh SysCollector Overview" breadcrumbs={[{ label: "SysCollector Overview" }]}>
      <div className="space-y-8">
        {/* Overview */}
        <section>
          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            The SysCollector module is responsible for collecting comprehensive system inventory information from
            monitored endpoints. It gathers data about hardware, operating system, installed packages, running
            processes, network configuration, and more.
          </p>
        </section>

        {/* Sequence Diagrams */}
        <section>
          <h2 className="text-3xl font-bold text-foreground mb-4">Sequence Diagrams</h2>

          <div className="space-y-6">
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-xl font-semibold text-foreground mb-4">WM-SysCollector Sequence</h3>
              <ExpandableImage
                src="/placeholder.svg?height=400&width=900"
                alt="WM-SysCollector Sequence Diagram"
                caption="Sequence diagram for WM-SysCollector workflow - Click to expand"
              />
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-xl font-semibold text-foreground mb-4">SysCollector Agent-Side Sequence</h3>
              <ExpandableImage
                src="/placeholder.svg?height=400&width=900"
                alt="SysCollector Agent-Side Sequence Diagram"
                caption="Agent-side sequence diagram for SysCollector - Click to expand"
              />
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-xl font-semibold text-foreground mb-4">Manager-Side Sequence</h3>
              <ExpandableImage
                src="/placeholder.svg?height=400&width=900"
                alt="Manager-Side Sequence Diagram"
                caption="Manager-side sequence diagram for SysCollector - Click to expand"
              />
            </div>
          </div>
        </section>

        {/* Key Features */}
        <section>
          <h2 className="text-3xl font-bold text-foreground mb-4">Key Features</h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-lg font-semibold text-foreground mb-3">Comprehensive Inventory</h3>
              <p className="text-muted-foreground">
                Collects detailed information about hardware specifications, operating system details, installed
                software packages, running processes, network interfaces, open ports, system users, and services.
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-lg font-semibold text-foreground mb-3">Periodic Scanning</h3>
              <p className="text-muted-foreground">
                Performs scheduled scans at configurable intervals to detect changes in system inventory and maintain
                up-to-date information about monitored endpoints.
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-lg font-semibold text-foreground mb-3">Change Detection</h3>
              <p className="text-muted-foreground">
                Compares current system state with previously stored data to identify additions, modifications, and
                deletions in system inventory components.
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-lg font-semibold text-foreground mb-3">Reliable Synchronization</h3>
              <p className="text-muted-foreground">
                Uses the Agent Sync Protocol to ensure reliable delivery of inventory data to the manager, with
                persistence and retry mechanisms for guaranteed synchronization.
              </p>
            </div>
          </div>
        </section>

        {/* Related Documentation */}
        <section className="bg-muted rounded-lg p-6">
          <h3 className="text-xl font-semibold text-foreground mb-4">Related Documentation</h3>
          <div className="space-y-2">
            <a href="/syscollector-database" className="block text-primary hover:underline">
              → SysCollector Database Schema
            </a>
            <a href="/syscollector-architecture" className="block text-primary hover:underline">
              → SysCollector Architecture Details
            </a>
          </div>
        </section>
      </div>
    </DocLayout>
  )
}
