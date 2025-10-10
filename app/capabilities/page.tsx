import { DocLayout } from "@/components/doc-layout"
import { ExpandableImage } from "@/components/expandable-image"

export default function CapabilitiesPage() {
  return (
    <DocLayout title="High Level Capabilities Overview" breadcrumbs={[{ label: "Capabilities" }]}>
      <div className="space-y-8">
        {/* File Integrity Monitoring */}
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">File Integrity Monitoring</h2>
          <ExpandableImage
                      src="/fim.png"
                      alt="Wazuh Agent Architecture"
                      caption="Wazuh Agent Architecture - Shows agent modules and data flow"
                      className="my-6"
                    />
          <div className="space-y-4 text-foreground/90 leading-relaxed">
            <p>
              The FIM module runs periodic scans on specific paths and monitors specific directories for changes in real
              time. You can set which paths to monitor in the configuration of the Wazuh agents and manager.
            </p>
            <p>
              The Wazuh FIM module uses two databases to collect FIM event data, such as file creation, modification,
              and deletion data. One is a local SQLite-based database on the monitored endpoint that stores the data in:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>
                <code className="bg-muted px-2 py-1 rounded text-sm">
                  C:\Program Files (x86)\ossec-agent\queue\fim\db
                </code>{" "}
                on Windows
              </li>
              <li>
                <code className="bg-muted px-2 py-1 rounded text-sm">/var/ossec/queue/fim/db</code> on Linux
              </li>
              <li>
                <code className="bg-muted px-2 py-1 rounded text-sm">/Library/Ossec/queue/fim/db</code> on macOS
              </li>
            </ul>
            <p>
              The other is an agent database on the Wazuh server. The{" "}
              <code className="bg-muted px-2 py-1 rounded text-sm">wazuh-db</code> daemon creates and manages a database
              for each agent on the Wazuh server. It uses the ID of the agent to identify the database. This service
              stores the databases at <code className="bg-muted px-2 py-1 rounded text-sm">/var/ossec/queue/db</code>.
            </p>
            <p>The FIM module keeps the Wazuh agent and the Wazuh server databases synchronized with each other.</p>
          </div>
        </section>

        {/* Malware Detection */}
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">Malware Detection</h2>
          <ExpandableImage
                      src="/md.png"
                      alt="Wazuh Agent Architecture"
                      caption="Wazuh Agent Architecture - Shows agent modules and data flow"
                      className="my-6"
                    />
          <p className="text-foreground/90 leading-relaxed">
            Wazuh uses the Rootcheck module to detect anomalies that might indicate the presence of malware in an
            endpoint.
          </p>
        </section>

        {/* SCA Assessment */}
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">SCA Assessment</h2>
          <ExpandableImage
                      src="/sca.png"
                      alt="Wazuh Agent Architecture"
                      caption="Wazuh Agent Architecture - Shows agent modules and data flow"
                      className="my-6"
                    />
          <p className="text-foreground/90 leading-relaxed">
            Security Configuration Assessment (SCA) evaluates system configurations against security policies and
            compliance standards.
          </p>
        </section>

        {/* Active Response */}
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">Active Response</h2>
          <ExpandableImage
                      src="/ar.png"
                      alt="Wazuh Agent Architecture"
                      caption="Wazuh Agent Architecture - Shows agent modules and data flow"
                      className="my-6"
                    />
          <div className="space-y-4 text-foreground/90 leading-relaxed">
            <h3 className="text-xl font-semibold text-foreground">Types of Active Response</h3>
            <p>An active response can either be:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>
                <strong>Stateless active responses</strong> are one-time actions without an event definition to revert
                or stop them.
              </li>
              <li>
                <strong>Stateful responses</strong> revert or stop their actions after a period of time.
              </li>
            </ul>
          </div>
        </section>

        {/* Log Data Collection */}
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">Log Data Collection</h2>
          <ExpandableImage
                      src="/logdata.png"
                      alt="Wazuh Agent Architecture"
                      caption="Wazuh Agent Architecture - Shows agent modules and data flow"
                      className="my-6"
                    />
          <p className="text-foreground/90 leading-relaxed">
            Wazuh agents collect and forward log data from various sources to the Wazuh manager for analysis and
            correlation.
          </p>
        </section>

        {/* Vulnerability Detection */}
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">Vulnerability Detection</h2>
          <ExpandableImage
                      src="/vd.png"
                      alt="Wazuh Agent Architecture"
                      caption="Wazuh Agent Architecture - Shows agent modules and data flow"
                      className="my-6"
                    />
                     <ExpandableImage
                      src="/vd1.png"
                      alt="Wazuh Agent Architecture"
                      caption="Wazuh Agent Architecture - Shows agent modules and data flow"
                      className="my-6"
                    />
          <p className="text-foreground/90 leading-relaxed">
            The vulnerability detection module identifies known vulnerabilities in installed software packages by
            correlating system inventory with vulnerability databases.
          </p>
        </section>

        {/* Command Monitoring */}
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">Command Monitoring</h2>
          <ExpandableImage
                      src="/comand.png"
                      alt="Wazuh Agent Architecture"
                      caption="Wazuh Agent Architecture - Shows agent modules and data flow"
                      className="my-6"
                    />
          <p className="text-foreground/90 leading-relaxed">
            Command monitoring allows Wazuh to execute commands on monitored endpoints and collect their output for
            analysis and alerting.
          </p>
        </section>
      </div>
    </DocLayout>
  )
}
