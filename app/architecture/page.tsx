import { DocLayout } from "@/components/doc-layout"
import { ImageIcon } from "lucide-react"

export default function ArchitecturePage() {
  return (
    <DocLayout title="System Architecture" breadcrumbs={[{ label: "System Architecture" }]}>
      <div className="space-y-8">
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">High-Level System Architecture Diagram</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">The Wazuh architecture is composed of:</p>
          <ol className="list-decimal list-inside space-y-2 text-foreground mb-6">
            <li>
              A multi-platform Wazuh agent which is deployed on endpoints to collect and forward security data to the
              Wazuh server
            </li>
            <li>The Wazuh server used for event analysis</li>
            <li>Wazuh indexer which store the analyzed data</li>
            <li>Wazuh dashboard for alerting and visualization</li>
          </ol>
          <div className="bg-muted border-2 border-dashed border-border rounded-lg p-12 flex flex-col items-center justify-center gap-4 my-8">
            <ImageIcon className="w-16 h-16 text-muted-foreground" />
            <p className="text-muted-foreground font-medium">System Architecture Diagram</p>
            <p className="text-sm text-muted-foreground">Place your architecture diagram image here</p>
          </div>
          <div className="bg-blue-50 border-l-4 border-primary p-4 rounded">
            <p className="text-sm text-foreground">
              <strong>Note:</strong> Wazuh also supports agentless monitoring for systems and devices where installing
              the Wazuh agent is not possible.
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">Deployment Options</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            The Wazuh central components can be deployed in different ways, depending on scalability and availability
            needs:
          </p>
          <div className="space-y-4">
            <div className="bg-card border border-border rounded-lg p-4">
              <h3 className="font-semibold text-foreground mb-2">1. All-in-one deployment</h3>
              <p className="text-muted-foreground">
                All Wazuh components (server, indexer, and dashboard) are installed on a single server.
              </p>
            </div>
            <div className="bg-card border border-border rounded-lg p-4">
              <h3 className="font-semibold text-foreground mb-2">2. Single-node deployment</h3>
              <p className="text-muted-foreground">
                The Wazuh server, indexer, and dashboard are each deployed on separate servers.
              </p>
            </div>
            <div className="bg-card border border-border rounded-lg p-4">
              <h3 className="font-semibold text-foreground mb-2">3. Multi-node deployment</h3>
              <p className="text-muted-foreground">
                Typically, one instance of the Wazuh dashboard and multiple instances of the Wazuh server (Wazuh server
                cluster) and indexer (Wazuh indexer cluster) are deployed on their individual servers, respectively.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">Component Communication</h2>

          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Wazuh Agent - Wazuh Server</h3>
              <p className="text-muted-foreground leading-relaxed">
                The Wazuh agent continuously sends events to the Wazuh server for analysis and threat detection.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Wazuh Server - Wazuh Indexer</h3>
              <p className="text-muted-foreground leading-relaxed">
                The Wazuh server uses Filebeat to send alert and event data to the Wazuh indexer, using TLS encryption.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Wazuh Dashboard - Wazuh Server/Indexer</h3>
              <p className="text-muted-foreground leading-relaxed">
                The Wazuh dashboard queries the Wazuh server API (by default listening on port 55000/TCP on the Wazuh
                server) to display configuration and status-related information of the Wazuh server and agents.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">Required Ports</h2>
          <div className="overflow-x-auto">
            <table>
              <thead>
                <tr>
                  <th>Component</th>
                  <th>Port</th>
                  <th>Protocol</th>
                  <th>Purpose</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td rowSpan={6} className="font-semibold">
                    Wazuh Server
                  </td>
                  <td>1514</td>
                  <td>TCP (default)</td>
                  <td>Agent connection service</td>
                </tr>
                <tr>
                  <td>1514</td>
                  <td>UDP (optional)</td>
                  <td>Agent connection service (disabled by default)</td>
                </tr>
                <tr>
                  <td>1515</td>
                  <td>TCP</td>
                  <td>Agent enrollment service</td>
                </tr>
                <tr>
                  <td>1516</td>
                  <td>TCP</td>
                  <td>Wazuh cluster daemon</td>
                </tr>
                <tr>
                  <td>514</td>
                  <td>UDP/TCP</td>
                  <td>Wazuh Syslog collector (disabled by default)</td>
                </tr>
                <tr>
                  <td>55000</td>
                  <td>TCP</td>
                  <td>Wazuh server RESTful API</td>
                </tr>
                <tr>
                  <td rowSpan={2} className="font-semibold">
                    Wazuh Indexer
                  </td>
                  <td>9200</td>
                  <td>TCP</td>
                  <td>Wazuh indexer RESTful API</td>
                </tr>
                <tr>
                  <td>9300-9400</td>
                  <td>TCP</td>
                  <td>Wazuh indexer cluster communication</td>
                </tr>
                <tr>
                  <td className="font-semibold">Wazuh Dashboard</td>
                  <td>443</td>
                  <td>TCP</td>
                  <td>Wazuh web user interface</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </DocLayout>
  )
}
