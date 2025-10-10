import { DocLayout } from "@/components/doc-layout"

export default function SysCollectorArchitecturePage() {
  return (
    <DocLayout title="Wazuh SysCollector Architecture" breadcrumbs={[{ label: "SysCollector Architecture" }]}>
      <div className="space-y-8">
        {/* Overview */}
        <section>
          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            The Syscollector module implements a dual event architecture designed to provide both immediate alerting and
            reliable state synchronization for system inventory monitoring. It combines stateless events with persistent
            stateful events using the Agent Sync Protocol for guaranteed delivery.
          </p>
        </section>

        {/* Main Components */}
        <section>
          <h2 className="text-3xl font-bold text-foreground mb-4">Main Components</h2>

          <div className="space-y-6">
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-xl font-semibold text-foreground mb-3">Database Integration (DBSync)</h3>
              <p className="text-muted-foreground mb-3">
                The local database component responsible for storing and comparing system inventory states.
              </p>
              <div className="bg-muted rounded-lg p-4">
                <p className="font-semibold text-foreground mb-2">Responsibilities:</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>DBSync manages the actual SQLite database operations and synchronization</li>
                  <li>Provides transaction-based state comparison through callback mechanisms</li>
                  <li>Compares current system state with stored state via database transactions</li>
                  <li>Triggers transaction callbacks when changes are detected</li>
                  <li>Supports atomic database transactions for consistency</li>
                  <li>Manages different inventory tables (hardware, OS, packages, processes, etc.)</li>
                </ul>
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-xl font-semibold text-foreground mb-3">
                Agent Sync Protocol Integration (C++ Interface)
              </h3>
              <p className="text-muted-foreground mb-3">
                Syscollector integrates with the sync protocol through the C++ interface.
              </p>
              <div className="bg-muted rounded-lg p-4">
                <p className="font-semibold text-foreground mb-2">Responsibilities:</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>
                    Creates and manages sync protocol instance via{" "}
                    <code className="bg-background px-1 rounded">initSyncProtocol()</code>
                  </li>
                  <li>
                    Persists differences using <code className="bg-background px-1 rounded">persistDifference()</code>{" "}
                    when changes detected
                  </li>
                  <li>
                    Triggers periodic synchronization via{" "}
                    <code className="bg-background px-1 rounded">syncModule()</code>
                  </li>
                  <li>
                    Handles manager responses through{" "}
                    <code className="bg-background px-1 rounded">parseResponseBuffer()</code>
                  </li>
                  <li>Manages persistent queue for reliable message delivery</li>
                  <li>Uses IAgentSyncProtocol interface for better C++ integration</li>
                </ul>
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-xl font-semibold text-foreground mb-3">Transaction Callbacks</h3>
              <p className="text-muted-foreground mb-3">
                Handle database comparison results and generate appropriate events.
              </p>
              <div className="bg-muted rounded-lg p-4">
                <p className="font-semibold text-foreground mb-2">Responsibilities:</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>Process database transaction results from DBSync</li>
                  <li>Determine change type (create, modify, delete) based on stored state</li>
                  <li>Generate both stateless and stateful events for each change</li>
                  <li>Handle inventory item hashing for unique identification</li>
                  <li>Coordinate event generation and persistence</li>
                  <li>Called for all changes detected through database transactions</li>
                </ul>
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-xl font-semibold text-foreground mb-3">Periodic Scanning Thread</h3>
              <p className="text-muted-foreground mb-3">
                Dedicated thread that performs system inventory scans at configured intervals.
              </p>
              <div className="bg-muted rounded-lg p-4">
                <p className="font-semibold text-foreground mb-2">Responsibilities:</p>
                <p className="text-muted-foreground mb-2">
                  <code className="bg-background px-2 py-1 rounded">Syscollector::syncLoop()</code> - Main scanning
                  thread:
                </p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                  <li>Runs periodic inventory collection based on configured interval</li>
                  <li>Triggers scans for enabled inventory types (hardware, OS, packages, etc.)</li>
                  <li>Coordinates with SysInfo provider for data collection</li>
                  <li>Manages scan timing and throttling</li>
                  <li>
                    Triggers <code className="bg-background px-1 rounded">updateChanges()</code> which leads to database
                    transactions and callbacks
                  </li>
                  <li>Runs continuously in background thread launched at Syscollector startup</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Event Flow */}
        <section>
          <h2 className="text-3xl font-bold text-foreground mb-4">Event Flow Architecture</h2>

          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-xl font-semibold text-foreground mb-4">Complete Syscollector Event Flow</h3>
            <div className="bg-muted rounded-lg p-6 font-mono text-sm overflow-x-auto">
              <pre className="text-foreground whitespace-pre">
                {`System Inventory Change Detected
│
▼
scanHardware() / scanPackages() / scan*()
│
▼
updateChanges() ──────────────► DBSync Database Operation
│                                │
▼                                ▼
notifyChange() / processEvent()  Compare with stored state
│
├─► Generate Stateless Event ─────► reportDiffFunction() ─────► Manager
│   (immediate)
│
└─► Generate Stateful Event ──────► persistDiffFunction()
    │
    └─► persistDifference()
        │
        ▼
        Sync Protocol Database
        │
        ▼
        Periodic Sync Thread (syncLoop)
        │
        └─► syncModule()
            │
            ▼
            Manager`}
              </pre>
            </div>
          </div>
        </section>

        {/* Dual Event System */}
        <section>
          <h2 className="text-3xl font-bold text-foreground mb-4">Dual Event System</h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-xl font-semibold text-foreground mb-3">Stateless Events</h3>
              <p className="text-muted-foreground mb-4">
                Generated immediately when changes are detected and sent directly to the manager:
              </p>
              <div className="bg-muted rounded-lg p-4 mb-4">
                <code className="text-sm text-foreground">
                  {`if (m_reportDiffFunction) {
  m_reportDiffFunction(data.dump());
}`}
                </code>
              </div>
              <div className="bg-background rounded-lg p-4">
                <p className="font-semibold text-foreground mb-2">Characteristics:</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground text-sm">
                  <li>Sent immediately when changes detected</li>
                  <li>Contain essential inventory change information</li>
                  <li>No persistence or retry mechanism</li>
                  <li>Lost if network is down or agent restarts</li>
                </ul>
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-xl font-semibold text-foreground mb-3">Stateful Events (Synchronization State)</h3>
              <p className="text-muted-foreground mb-4">
                Generated with complete data including checksums and persisted for synchronization:
              </p>
              <div className="bg-muted rounded-lg p-4 mb-4">
                <code className="text-sm text-foreground break-all">
                  {`if (m_persistDiffFunction) {
  std::string id = calculateHashId(data, table);
  std::string index = getSyncIndexForTable(table);
  m_persistDiffFunction(id, operation, index, data.dump());
}`}
                </code>
              </div>
              <div className="bg-background rounded-lg p-4">
                <p className="font-semibold text-foreground mb-2">Characteristics:</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground text-sm">
                  <li>Include complete inventory metadata and checksums</li>
                  <li>Persisted to sync protocol database</li>
                  <li>Survive agent restarts and network failures</li>
                  <li>Synchronized periodically with manager</li>
                  <li>Use specific sync indexes for each inventory type</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Inventory Type Synchronization */}
        <section>
          <h2 className="text-3xl font-bold text-foreground mb-4">Inventory Type Synchronization</h2>
          <p className="text-muted-foreground mb-4">Each inventory type is synchronized with its specific index:</p>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-muted">
                  <th className="border border-border px-4 py-3 text-left font-semibold text-foreground">
                    Inventory Type
                  </th>
                  <th className="border border-border px-4 py-3 text-left font-semibold text-foreground">
                    Database Table
                  </th>
                  <th className="border border-border px-4 py-3 text-left font-semibold text-foreground">
                    Sync Protocol Index
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Hardware", "dbsync_hwinfo", "wazuh-states-inventory-hardware"],
                  ["OS", "dbsync_osinfo", "wazuh-states-inventory-system"],
                  ["Packages", "dbsync_packages", "wazuh-states-inventory-packages"],
                  ["Processes", "dbsync_processes", "wazuh-states-inventory-processes"],
                  ["Ports", "dbsync_ports", "wazuh-states-inventory-ports"],
                  ["Users", "dbsync_users", "wazuh-states-inventory-users"],
                  ["Groups", "dbsync_groups", "wazuh-states-inventory-groups"],
                  ["Services", "dbsync_services", "wazuh-states-inventory-services"],
                  ["Browser Extensions", "dbsync_browser_extensions", "wazuh-states-inventory-browser-extensions"],
                  ["Hotfixes", "dbsync_hotfixes", "wazuh-states-inventory-hotfixes"],
                  ["Network Interfaces", "dbsync_network_iface", "wazuh-states-inventory-interfaces"],
                  ["Network Protocols", "dbsync_network_protocol", "wazuh-states-inventory-protocols"],
                  ["Network Address", "dbsync_network_address", "wazuh-states-inventory-networks"],
                ].map(([type, table, index]) => (
                  <tr key={type} className="hover:bg-muted/50">
                    <td className="border border-border px-4 py-3 text-foreground">{type}</td>
                    <td className="border border-border px-4 py-3 text-muted-foreground">
                      <code className="bg-muted px-2 py-1 rounded text-sm">{table}</code>
                    </td>
                    <td className="border border-border px-4 py-3 text-muted-foreground">
                      <code className="bg-muted px-2 py-1 rounded text-sm">{index}</code>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Synchronization Thread */}
        <section>
          <h2 className="text-3xl font-bold text-foreground mb-4">Synchronization Architecture</h2>

          <div className="space-y-6">
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-xl font-semibold text-foreground mb-3">Periodic Synchronization Thread</h3>
              <p className="text-muted-foreground mb-4">
                Syscollector runs a dedicated synchronization mechanism as part of its main loop:
              </p>
              <div className="bg-muted rounded-lg p-4">
                <code className="text-sm text-foreground whitespace-pre-wrap">
                  {`// Function: Syscollector::syncLoop()
void Syscollector::syncLoop(std::unique_lock<std::mutex>& lock) {
  while (!m_stopping) {
    // Wait for sync interval
    m_cv.wait_for(lock, std::chrono::seconds(m_intervalValue));
    
    // Trigger synchronization of all pending inventory changes
    if (m_spSyncProtocol) {
      bool success = m_spSyncProtocol->synchronizeModule(
        Mode::DELTA,
        std::chrono::seconds(timeout),
        retries,
        maxEps
      );
    }
  }
}`}
                </code>
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-xl font-semibold text-foreground mb-3">Manager Response Handling</h3>
              <p className="text-muted-foreground mb-4">
                Syscollector processes manager responses through the syscom interface:
              </p>
              <div className="bg-muted rounded-lg p-4">
                <code className="text-sm text-foreground">
                  {`// Handle inventory sync messages from manager
bool ret = parseResponseBuffer(response_data, response_length);`}
                </code>
              </div>
            </div>
          </div>
        </section>
      </div>
    </DocLayout>
  )
}
