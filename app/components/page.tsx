import { DocLayout } from "@/components/doc-layout"
import { ExpandableImage } from "@/components/expandable-image"

export default function ComponentsPage() {
  return (
    <DocLayout title="Wazuh Components" breadcrumbs={[{ label: "Components" }]}>
      <div className="space-y-8">
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">Functional Diagram Overview</h2>
          <ExpandableImage
            src="/high level.png"
            alt="Wazuh High Level Functional Diagram"
            caption="Wazuh High Level Functional Diagram - Shows Agent, Server, and Indexer components"
            className="my-6"
          />
        </section>

        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">Wazuh Agent</h2>
          <ExpandableImage
            src="/agent.png"
            alt="Wazuh Agent Architecture"
            caption="Wazuh Agent Architecture - Shows agent modules and data flow"
            className="my-6"
          />

          <p className="text-muted-foreground leading-relaxed mb-4">
            The Wazuh agent runs on Linux, Windows, macOS, Solaris, AIX, and other operating systems. The Wazuh agent
            has a modular architecture. You need to enroll the Wazuh agent before connecting it to the Wazuh server for
            the first time. This process provides the agent with a unique key used for authentication and data
            encryption.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-6">
            All agent modules are configurable and perform different security tasks. This modular architecture allows
            you to configure each module according to your security needs.
          </p>

          <h3 className="text-xl font-semibold text-foreground mb-4">Agent Modules</h3>
          <div className="space-y-4">
            <div className="bg-card border border-border rounded-lg p-4">
              <h4 className="font-semibold text-foreground mb-2">Log Collector</h4>
              <p className="text-muted-foreground">
                Reads flat log files and Windows events, collecting operating system and application log messages.
              </p>
            </div>
            <div className="bg-card border border-border rounded-lg p-4">
              <h4 className="font-semibold text-foreground mb-2">Command Execution</h4>
              <p className="text-muted-foreground">
                Runs authorized commands periodically, collecting their output and reporting it back to the Wazuh server
                for further analysis.
              </p>
            </div>
            <div className="bg-card border border-border rounded-lg p-4">
              <h4 className="font-semibold text-foreground mb-2">File Integrity Monitoring (FIM)</h4>
              <p className="text-muted-foreground">
                Monitors the file system, reporting when files are created, deleted, or modified.
              </p>
            </div>
            <div className="bg-card border border-border rounded-lg p-4">
              <h4 className="font-semibold text-foreground mb-2">Security Configuration Assessment (SCA)</h4>
              <p className="text-muted-foreground">
                Provides continuous configuration assessment, utilizing out-of-the-box checks based on the Center of
                Internet Security (CIS) benchmarks.
              </p>
            </div>
            <div className="bg-card border border-border rounded-lg p-4">
              <h4 className="font-semibold text-foreground mb-2">System Inventory</h4>
              <p className="text-muted-foreground">
                Periodically runs scans to collect inventory data such as operating system version, network interfaces,
                running processes, installed applications, and a list of open ports. Scan results are stored in local
                SQLite databases that can be queried remotely.
              </p>
            </div>
            <div className="bg-card border border-border rounded-lg p-4">
              <h4 className="font-semibold text-foreground mb-2">Malware Detection</h4>
              <p className="text-muted-foreground">
                Uses a non-signature-based approach to detect anomalies and the possible presence of rootkits. It also
                looks for hidden processes, hidden files, and hidden ports while monitoring system calls.
              </p>
            </div>
            <div className="bg-card border border-border rounded-lg p-4">
              <h4 className="font-semibold text-foreground mb-2">Active Response</h4>
              <p className="text-muted-foreground">
                Runs automatic actions when threats are detected, triggering responses to block a network connection,
                stop a running process, or delete a malicious file. Users can also create custom responses when
                required.
              </p>
            </div>
            <div className="bg-card border border-border rounded-lg p-4">
              <h4 className="font-semibold text-foreground mb-2">Container Security Monitoring</h4>
              <p className="text-muted-foreground">
                Integrates with the Docker Engine API to monitor changes in a containerized environment.
              </p>
            </div>
            <div className="bg-card border border-border rounded-lg p-4">
              <h4 className="font-semibold text-foreground mb-2">Cloud Security Monitoring</h4>
              <p className="text-muted-foreground">
                Monitors cloud providers such as Amazon Web Services, Microsoft Azure, or Google GCP, communicating
                natively with their APIs.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">Wazuh Server</h2>
          <ExpandableImage
            src="/server.png"
            alt="Wazuh Server Architecture"
            caption="Wazuh Server Architecture - Shows server components and services"
            className="my-6"
          />

          <div className="space-y-4">
            <div className="bg-card border border-border rounded-lg p-4">
              <h4 className="font-semibold text-foreground mb-2">Agent Enrollment Service</h4>
              <p className="text-muted-foreground">
                Registers new Wazuh agents and generates and distributes unique authentication keys to each agent. It
                runs as a network service and supports TLS and SSL certificate–based authentication, or enrollment using
                a fixed password.
              </p>
            </div>
            <div className="bg-card border border-border rounded-lg p-4">
              <h4 className="font-semibold text-foreground mb-2">Agent Connection Service</h4>
              <p className="text-muted-foreground">
                Manages communication between Wazuh agents and the Wazuh server. It validates Wazuh agent identities
                using enrollment keys, enforces encryption for secure data transfer, and enables centralized
                configuration management to push updated agent settings remotely.
              </p>
            </div>
            <div className="bg-card border border-border rounded-lg p-4">
              <h4 className="font-semibold text-foreground mb-2">Analysis Engine</h4>
              <p className="text-muted-foreground mb-3">
                At the core of Wazuh threat detection capabilities, the Analysis engine processes received security data
                using decoders and rules:
              </p>
              <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                <li>
                  Decoders classify log types (for example, Windows events, SSH logs, web server logs) and extract
                  relevant fields such as IP addresses, usernames, and event IDs.
                </li>
                <li>
                  Rules match decoded events against known patterns to detect threats and anomalies. When triggered,
                  rules generate alerts and invoke incident response actions.
                </li>
              </ul>
            </div>
            <div className="bg-card border border-border rounded-lg p-4">
              <h4 className="font-semibold text-foreground mb-2">Wazuh Server API</h4>
              <p className="text-muted-foreground">
                Provides a programmatic interface for interacting with the Wazuh server. It allows administrators using
                the Wazuh dashboard or command line to configure and manage agents or servers, monitor system health,
                query alerts and endpoint data, and create or update decoders and rules.
              </p>
            </div>
            <div className="bg-card border border-border rounded-lg p-4">
              <h4 className="font-semibold text-foreground mb-2">Wazuh Cluster Daemon</h4>
              <p className="text-muted-foreground">
                Enables horizontal scaling by linking multiple Wazuh servers into a cluster.
              </p>
            </div>
            <div className="bg-card border border-border rounded-lg p-4">
              <h4 className="font-semibold text-foreground mb-2">Filebeat</h4>
              <p className="text-muted-foreground">
                Forwards events and alerts from the Wazuh analysis engine to the Wazuh indexer.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">Wazuh Indexer</h2>
          <ExpandableImage
            src="/indexer.png"
            alt="Wazuh Indexer Architecture"
            caption="Wazuh Indexer Architecture - Shows indexing and data storage structure"
            className="my-6"
          />

          <p className="text-muted-foreground leading-relaxed mb-4">
            The Wazuh indexer is a highly scalable, full-text search and analytics engine. This Wazuh central component
            indexes and stores alerts generated by the Wazuh server and provides near real-time data search and
            analytics capabilities.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-4">
            The Wazuh indexer can be configured as a single-node or multi-node cluster, providing scalability and high
            availability.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-4">
            The Wazuh indexer stores data as JSON documents. Each document correlates a set of keys, field names, or
            properties with their corresponding values, which can be strings, numbers, Boolean values, dates, arrays of
            values, geolocations, or other types of data.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            An index is a collection of related documents. The documents stored in the Wazuh indexer are distributed
            across different containers known as shards. By distributing the documents across multiple shards and
            distributing those shards across various nodes, the Wazuh indexer can ensure redundancy. This protects your
            system against hardware failures and increases query capacity as nodes are added to a cluster.
          </p>
        </section>
      </div>
    </DocLayout>
  )
}
