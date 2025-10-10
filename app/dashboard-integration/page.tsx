import { DocLayout } from "@/components/doc-layout"
import { ExpandableImage } from "@/components/expandable-image"
import { Server, Database, Monitor, CheckCircle, XCircle, AlertTriangle } from "lucide-react"

export default function DashboardIntegrationPage() {
  return (
    <DocLayout
      title="Integrate Kibana Dashboard with Wazuh Manager & Indexer"
      breadcrumbs={[{ label: "Dashboard Integration" }]}
    >
      <div className="space-y-8">
        {/* Overview */}
        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-4">Overview</h2>
          <p className="text-muted-foreground leading-relaxed">
            A deployment and validation runbook for getting the Wazuh web UI (Kibana/Wazuh Dashboard) working end-to-end
            with the <strong>Manager</strong> and the <strong>Indexer</strong>.
          </p>
        </section>

        {/* Integration Diagram */}
        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-4">Integration Diagram</h2>
          <ExpandableImage
            src="/placeholder.svg?height=700&width=1400"
            alt="Wazuh Dashboard Integration Diagram"
            caption="Complete integration flow showing setup, validation gates, and troubleshooting paths"
          />
        </section>

        {/* Core Steps */}
        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-4">Core Integration Steps</h2>

          <div className="space-y-6">
            {/* Step 1: Prerequisites */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-xl font-semibold text-foreground mb-3 flex items-center gap-2">
                <Server className="w-5 h-5 text-blue-600" />
                1. Start / Prerequisites
              </h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold mt-1">•</span>
                  <span>Ensure network reachability between Manager, Dashboard, and Indexer</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold mt-1">•</span>
                  <span>
                    Open required ports:
                    <ul className="ml-6 mt-2 space-y-1">
                      <li>• 1514/1515 for agents ↔ manager</li>
                      <li>• 5601 for dashboard</li>
                      <li>• 9200 for indexer</li>
                    </ul>
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold mt-1">•</span>
                  <span>Set hostnames and TLS certificates if using HTTPS</span>
                </li>
              </ul>
            </div>

            {/* Step 2: Install & Secure */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-xl font-semibold text-foreground mb-3 flex items-center gap-2">
                <Database className="w-5 h-5 text-green-600" />
                2. Install & Secure
              </h3>
              <ul className="space-y-2 text-muted-foreground mb-4">
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold mt-1">•</span>
                  <span>
                    <strong className="text-foreground">Install Indexer</strong> (OpenSearch) and configure
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold mt-1">•</span>
                  <span>
                    <strong className="text-foreground">Install Wazuh Manager</strong> and configure
                  </span>
                </li>
              </ul>

              {/* Decision Point 1 */}
              <div className="bg-muted rounded-lg p-4 mt-4">
                <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-amber-600" />
                  Decision Point: Test Events Received?
                </h4>
                <div className="space-y-3">
                  <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <XCircle className="w-4 h-4 text-red-600" />
                      <span className="font-semibold text-red-900 dark:text-red-100">No</span>
                    </div>
                    <p className="text-sm text-red-800 dark:text-red-200">
                      <strong>Fix Events/TLS</strong> (red path): Correct keys/certs, connectivity, enroll an agent and
                      re-test
                    </p>
                  </div>
                  <div className="bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="font-semibold text-green-900 dark:text-green-100">Yes</span>
                    </div>
                    <p className="text-sm text-green-800 dark:text-green-200">Proceed to next step (green path)</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3: Install Dashboard */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-xl font-semibold text-foreground mb-3 flex items-center gap-2">
                <Monitor className="w-5 h-5 text-purple-600" />
                3. Install Wazuh Dashboard
              </h3>
              <ul className="space-y-2 text-muted-foreground mb-4">
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold mt-1">•</span>
                  <span>Install Kibana plugin / Wazuh UI</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold mt-1">•</span>
                  <span>Create index patterns and import Wazuh visualizations</span>
                </li>
              </ul>

              {/* Decision Point 2 */}
              <div className="bg-muted rounded-lg p-4 mt-4">
                <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-amber-600" />
                  Decision Point: See Data in Discover?
                </h4>
                <div className="space-y-3">
                  <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <XCircle className="w-4 h-4 text-red-600" />
                      <span className="font-semibold text-red-900 dark:text-red-100">No</span>
                    </div>
                    <p className="text-sm text-red-800 dark:text-red-200">
                      <strong>Troubleshoot data flow</strong>: Check index templates, pipeline, permissions, and ingest
                    </p>
                  </div>
                  <div className="bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="font-semibold text-green-900 dark:text-green-100">Yes</span>
                    </div>
                    <p className="text-sm text-green-800 dark:text-green-200">
                      <strong>Operate & Monitor</strong> (normal usage)
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Command Reference */}
        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-4">Quick Command / Path Reference</h2>
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-foreground mb-2">Manager Logs</h4>
                <code className="text-sm bg-muted px-3 py-1 rounded">/var/ossec/logs/ossec.log</code>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">Dashboard Configuration</h4>
                <div className="space-y-1">
                  <code className="text-sm bg-muted px-3 py-1 rounded block">/opt/wazuh/.../kibana.yml</code>
                  <code className="text-sm bg-muted px-3 py-1 rounded block">/opt/wazuh/.../wazuh.yml</code>
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">Indexer Health Check</h4>
                <code className="text-sm bg-muted px-3 py-1 rounded">curl -X GET "localhost:9200/_cluster/health"</code>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">Alerts Count</h4>
                <code className="text-sm bg-muted px-3 py-1 rounded">
                  curl -X GET "localhost:9200/wazuh-alerts-*/_count"
                </code>
              </div>
            </div>
          </div>
        </section>

        {/* Validation Gates */}
        <section className="bg-primary/5 border border-primary/20 rounded-lg p-6">
          <h2 className="text-2xl font-semibold text-foreground mb-4">Two Validation Gates</h2>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-foreground">Gate 1: Manager Receiving Agent Events</h4>
                <p className="text-sm text-muted-foreground">
                  Ensure events reach the manager before proceeding to dashboard installation
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-foreground">Gate 2: Dashboard Discover Shows Data</h4>
                <p className="text-sm text-muted-foreground">
                  Verify data indexing and visualization before normal operations
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Practical Usage */}
        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-4">How to Use This Practically</h2>
          <div className="space-y-3">
            <div className="flex items-start gap-2">
              <span className="text-primary font-bold mt-1">1.</span>
              <span className="text-muted-foreground">
                <strong className="text-foreground">Stand up environment:</strong> Set up indexer → manager → dashboard
                (in that order)
              </span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-primary font-bold mt-1">2.</span>
              <span className="text-muted-foreground">
                <strong className="text-foreground">Validate at each gate:</strong> First ensure events reach the
                manager, then ensure they index and appear in Dashboard
              </span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-primary font-bold mt-1">3.</span>
              <span className="text-muted-foreground">
                <strong className="text-foreground">Operate from the dashboard:</strong> Pick a module, fetch data,
                visualize, then either trigger an active response or continue monitoring
              </span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-primary font-bold mt-1">4.</span>
              <span className="text-muted-foreground">
                <strong className="text-foreground">When something breaks:</strong> Use the command reference and
                troubleshooting tips to check logs, TLS, and index health
              </span>
            </div>
          </div>
        </section>
      </div>
    </DocLayout>
  )
}
