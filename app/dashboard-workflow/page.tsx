import { DocLayout } from "@/components/doc-layout"
import { ExpandableImage } from "@/components/expandable-image"
import { AlertCircle, CheckCircle, Activity, Shield, FileSearch, Bug, Settings, BarChart3 } from "lucide-react"

export default function DashboardWorkflowPage() {
  return (
    <DocLayout title="Wazuh Dashboard Workflow" breadcrumbs={[{ label: "Dashboard Workflow" }]}>
      <div className="space-y-8">
        {/* Overview */}
        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-4">Overview</h2>
          <p className="text-muted-foreground leading-relaxed">
            A high-level flow of how a user navigates the Wazuh dashboard, how each module fetches and renders data, and
            what happens after an analyst reviews the results (active response vs. keep monitoring).
          </p>
        </section>

        {/* Workflow Diagram */}
        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-4">Workflow Diagram</h2>
          <ExpandableImage
            src="/placeholder.svg?height=600&width=1200"
            alt="Wazuh Dashboard Workflow Diagram"
            caption="Complete workflow showing user navigation, module selection, data fetching, and analyst actions"
          />
        </section>

        {/* Main Path */}
        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-4">Main Path</h2>

          <div className="space-y-6">
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-xl font-semibold text-foreground mb-3 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                1. User Login → Dashboard Home
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                The user signs in and lands on the main dashboard home screen.
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-xl font-semibold text-foreground mb-3 flex items-center gap-2">
                <Activity className="w-5 h-5 text-blue-600" />
                2. Select Module / Section
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                From the home screen, the user chooses one of the top modules:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="flex items-center gap-2 text-sm">
                  <Shield className="w-4 h-4 text-primary" />
                  <span>Threat Hunting</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <FileSearch className="w-4 h-4 text-primary" />
                  <span>File Integrity Monitoring (FIM)</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <AlertCircle className="w-4 h-4 text-primary" />
                  <span>Vulnerability Detection</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Settings className="w-4 h-4 text-primary" />
                  <span>Configuration Assessment</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Shield className="w-4 h-4 text-primary" />
                  <span>MITRE ATT&CK</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <BarChart3 className="w-4 h-4 text-primary" />
                  <span>Inventory Data</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Bug className="w-4 h-4 text-primary" />
                  <span>Malware Detection</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <BarChart3 className="w-4 h-4 text-primary" />
                  <span>Reporting</span>
                </div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-xl font-semibold text-foreground mb-3">3. Per-Module Pipeline</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                This pipeline repeats for each module selected:
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold mt-1">•</span>
                  <span>
                    <strong className="text-foreground">Query & Data Fetching</strong> – The dashboard queries the
                    indexer/manager for the relevant data set
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold mt-1">•</span>
                  <span>
                    <strong className="text-foreground">Visualization Layer</strong> – Charts, tables, and panels render
                    the results for the analyst
                  </span>
                </li>
              </ul>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-xl font-semibold text-foreground mb-3">4. Analyst Actions</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                The analyst inspects the visuals and decides on one of two paths:
              </p>
              <div className="space-y-3">
                <div className="bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
                  <h4 className="font-semibold text-green-900 dark:text-green-100 mb-2">
                    Active Response Triggered (Green Path)
                  </h4>
                  <p className="text-sm text-green-800 dark:text-green-200">
                    Go to <strong>Manager & Agent Response Path</strong> to run a block, kill process, isolate host,
                    etc.
                  </p>
                </div>
                <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                  <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">
                    No Active Response (Blue Path)
                  </h4>
                  <p className="text-sm text-blue-800 dark:text-blue-200">
                    Continue to <strong>Continuous Monitoring Loop</strong> – return to dashboard, keep polling/alerting
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Key Idea */}
        <section className="bg-primary/5 border border-primary/20 rounded-lg p-6">
          <h2 className="text-2xl font-semibold text-foreground mb-4">Key Idea</h2>
          <p className="text-muted-foreground leading-relaxed">
            Every major dashboard area follows the same pattern:{" "}
            <strong className="text-foreground">
              select → fetch → visualize → analyst decision → (respond or continue monitoring)
            </strong>
            . This consistent workflow ensures analysts can efficiently navigate between different security modules
            while maintaining a unified approach to threat detection and response.
          </p>
        </section>
      </div>
    </DocLayout>
  )
}
