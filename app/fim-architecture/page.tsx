import { DocLayout } from "@/components/doc-layout"

export default function FIMArchitecturePage() {
  return (
    <DocLayout title="Wazuh FIM Architecture" breadcrumbs={[{ label: "FIM Architecture" }]}>
      <div className="space-y-8">
        {/* Overview */}
        <section>
          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            The FIM module implements a dual event architecture designed to provide both immediate alerting and reliable
            state synchronization for file integrity monitoring. It combines real-time stateless events with persistent
            stateful events using the Agent Sync Protocol for guaranteed delivery.
          </p>
        </section>

        {/* Main Components */}
        <section>
          <h2 className="text-3xl font-bold text-foreground mb-4">Main Components</h2>

          <div className="space-y-6">
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-xl font-semibold text-foreground mb-3">FIM Database Integration (FIMDB + DBSync)</h3>
              <p className="text-muted-foreground mb-3">
                The local database component responsible for storing and comparing file/registry states.
              </p>
              <div className="bg-muted rounded-lg p-4">
                <p className="font-semibold text-foreground mb-2">Responsibilities:</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>FIMDB acts as a wrapper around DBSync for FIM-specific operations</li>
                  <li>DBSync manages the actual SQLite database operations and synchronization</li>
                  <li>Provides transaction-based state comparison through callback mechanisms</li>
                  <li>Compares current file/registry state with stored state via database transactions</li>
                  <li>Triggers transaction callbacks when changes are detected</li>
                  <li>Supports atomic database transactions for consistency</li>
                </ul>
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-xl font-semibold text-foreground mb-3">Agent Sync Protocol Integration</h3>
              <p className="text-muted-foreground mb-3">
                FIM integrates with the sync protocol through C interface functions.
              </p>
              <div className="bg-muted rounded-lg p-4">
                <p className="font-semibold text-foreground mb-2">Responsibilities:</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>
                    Creates and manages sync protocol handle via{" "}
                    <code className="bg-background px-2 py-1 rounded">asp_create()</code>
                  </li>
                  <li>
                    Persists differences using{" "}
                    <code className="bg-background px-2 py-1 rounded">asp_persist_diff()</code> when changes detected
                  </li>
                  <li>
                    Triggers periodic synchronization via{" "}
                    <code className="bg-background px-2 py-1 rounded">asp_sync_module()</code>
                  </li>
                  <li>
                    Handles manager responses through{" "}
                    <code className="bg-background px-2 py-1 rounded">asp_parse_response_buffer()</code>
                  </li>
                  <li>Manages persistent queue for reliable message delivery</li>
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
                  <li>Process database transaction results from FIMDB</li>
                  <li>Determine change type (add, modify, delete) based on stored state</li>
                  <li>Generate both stateless and stateful events for each change</li>
                  <li>Handle file path hashing for unique identification</li>
                  <li>Coordinate event generation and persistence</li>
                  <li>Called for all changes detected through database transactions</li>
                </ul>
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-xl font-semibold text-foreground mb-3">Realtime Monitoring Threads</h3>
              <p className="text-muted-foreground mb-3">
                Dedicated threads that monitor filesystem changes in real-time and trigger event processing.
              </p>
              <div className="bg-muted rounded-lg p-4">
                <p className="font-semibold text-foreground mb-2">Responsibilities:</p>
                <p className="text-muted-foreground mb-2">
                  <code className="bg-background px-2 py-1 rounded">fim_run_realtime()</code> - Platform-specific
                  realtime monitoring thread:
                </p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                  <li>
                    Linux/Unix: Uses inotify to watch filesystem events (
                    <code className="bg-background px-1 rounded">INOTIFY_ENABLED</code>)
                  </li>
                  <li>
                    Windows: Uses ReadDirectoryChangesW API (<code className="bg-background px-1 rounded">WIN32</code>)
                  </li>
                  <li>Other platforms: Falls back to polling-based monitoring</li>
                  <li>Monitors configured directories for changes (create, modify, delete, move)</li>
                  <li>
                    Triggers <code className="bg-background px-1 rounded">fim_checker()</code> which leads to database
                    transactions and <code className="bg-background px-1 rounded">transaction_callback()</code>
                  </li>
                  <li>Runs continuously in background thread launched at FIM startup</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Event Flow Architecture */}
        <section>
          <h2 className="text-3xl font-bold text-foreground mb-4">Event Flow Architecture</h2>

          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-xl font-semibold text-foreground mb-4">Complete FIM Event Flow</h3>
            <div className="bg-muted rounded-lg p-6 font-mono text-sm overflow-x-auto">
              <pre className="text-foreground whitespace-pre">
                {`File/Registry Change Detected
│
▼
fim_checker() / registry checking
│
▼
fim_db_transaction_start() ──► FIMDB Database Operation
│                               │
▼                               ▼
transaction_callback()          Compare with stored state
│
├─► Generate Stateless Event ─────► send_syscheck_msg() ─────► Manager
│   (immediate)
│
└─► Generate Stateful Event ──────► persist_syscheck_msg()
    │
    └─► asp_persist_diff()
        │
        ▼
        Persistent Database
        │
        ▼
        Periodic Sync Thread (fim_run_integrity)
        │
        └─► asp_sync_module()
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
              <h3 className="text-xl font-semibold text-foreground mb-3">Stateless Events (Real-time Alerts)</h3>
              <p className="text-muted-foreground mb-4">
                Generated immediately when changes are detected and sent directly to the manager:
              </p>
              <div className="bg-muted rounded-lg p-4 mb-4">
                <code className="text-sm text-foreground">
                  {`if (notify_scan != 0 && txn_context->event->report_event) {
  send_syscheck_msg(stateless_event);
}`}
                </code>
              </div>
              <div className="bg-background rounded-lg p-4">
                <p className="font-semibold text-foreground mb-2">Characteristics:</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground text-sm">
                  <li>Sent immediately when changes detected</li>
                  <li>Contain essential alert information</li>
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
                  {`persist_syscheck_msg(file_path_sha1, 
  sync_operation, FIM_FILES_SYNC_INDEX, 
  stateful_event);`}
                </code>
              </div>
              <div className="bg-background rounded-lg p-4">
                <p className="font-semibold text-foreground mb-2">Characteristics:</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground text-sm">
                  <li>Include complete checksums and metadata</li>
                  <li>Persisted to sync protocol database</li>
                  <li>Survive agent restarts and network failures</li>
                  <li>Synchronized periodically with manager</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Database Transaction Flow */}
        <section>
          <h2 className="text-3xl font-bold text-foreground mb-4">Database Transaction Flow</h2>

          <div className="space-y-6">
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-xl font-semibold text-foreground mb-3">Transaction Process</h3>
              <p className="text-muted-foreground mb-4">
                FIM uses database transactions to ensure consistency between change detection and event generation:
              </p>
              <div className="bg-muted rounded-lg p-4">
                <code className="text-sm text-foreground">
                  {`TXN_HANDLE db_transaction_handle = 
  fim_db_transaction_start(FIMDB_FILE_TXN_TABLE,
                           transaction_callback,
                           &txn_ctx);`}
                </code>
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-xl font-semibold text-foreground mb-3">Transaction Callback Processing</h3>
              <p className="text-muted-foreground mb-3">
                The <code className="bg-muted px-2 py-1 rounded">transaction_callback()</code> function handles the
                database response:
              </p>
              <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
                <li>Receives database comparison result from FIMDB</li>
                <li>Determines change type (add, modify, delete) based on database state</li>
                <li>
                  Generates both event types:
                  <ul className="list-disc list-inside ml-6 mt-1">
                    <li>Stateless event for immediate alerts</li>
                    <li>Stateful event for synchronization</li>
                  </ul>
                </li>
                <li>Persists stateful event to sync protocol</li>
              </ol>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-xl font-semibold text-foreground mb-3">Central Event Processing Hub</h3>
              <p className="text-muted-foreground mb-3">
                Most FIM events flow through <code className="bg-muted px-2 py-1 rounded">transaction_callback()</code>,
                including:
              </p>
              <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                <li>File modifications detected by realtime monitoring</li>
                <li>New file creation events</li>
                <li>File attribute changes (permissions, ownership, etc.)</li>
                <li>Registry key and value changes (Windows)</li>
                <li>Scheduled scan results comparing current vs. stored state</li>
              </ul>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-xl font-semibold text-foreground mb-3">File Deletion Exception</h3>
              <p className="text-muted-foreground mb-3">
                File deletions are handled differently and may bypass{" "}
                <code className="bg-muted px-2 py-1 rounded">transaction_callback()</code> in some scenarios:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>
                  Standard deletions: Use{" "}
                  <code className="bg-muted px-1 rounded">fim_db_transaction_deleted_rows()</code> which calls{" "}
                  <code className="bg-muted px-1 rounded">transaction_callback()</code>
                </li>
                <li>Bulk cleanup: At scan completion, processes all files that weren't found during the scan</li>
                <li>
                  Special case: Some deletion events may be processed through alternative paths depending on detection
                  method
                </li>
              </ul>
              <div className="bg-muted rounded-lg p-4 mt-4">
                <code className="text-sm text-foreground">
                  {`// At end of file scan - handles files deleted since last scan
fim_db_transaction_deleted_rows(db_transaction_handle, 
                                transaction_callback, 
                                &txn_ctx);`}
                </code>
              </div>
            </div>
          </div>
        </section>

        {/* Synchronization Architecture */}
        <section>
          <h2 className="text-3xl font-bold text-foreground mb-4">Synchronization Architecture</h2>

          <div className="space-y-6">
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-xl font-semibold text-foreground mb-3">Periodic Synchronization Thread</h3>
              <p className="text-muted-foreground mb-4">FIM runs a dedicated thread for inventory synchronization:</p>
              <div className="bg-muted rounded-lg p-4">
                <code className="text-sm text-foreground whitespace-pre-wrap">
                  {`// Function: fim_run_integrity()
void * fim_run_integrity(__attribute__((unused)) void * args) {
  while (FOREVER()) {
    mdebug1("Running inventory synchronization.");
    
    // Trigger synchronization of all pending FIM changes
    asp_sync_module(syscheck.sync_handle, MODE_DELTA,
                   syscheck.sync_response_timeout, FIM_SYNC_RETRIES,
                   syscheck.sync_max_eps);
    
    sleep(syscheck.sync_interval);
  }
}`}
                </code>
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-xl font-semibold text-foreground mb-3">Manager Response Handling</h3>
              <p className="text-muted-foreground mb-4">
                FIM processes manager responses through the syscom interface:
              </p>
              <div className="bg-muted rounded-lg p-4">
                <code className="text-sm text-foreground">
                  {`// Handle FIM sync messages from manager
bool ret = asp_parse_response_buffer(syscheck.sync_handle, data, data_len);`}
                </code>
              </div>
            </div>
          </div>
        </section>
      </div>
    </DocLayout>
  )
}
