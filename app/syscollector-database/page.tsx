import { DocLayout } from "@/components/doc-layout"

export default function SysCollectorDatabasePage() {
  return (
    <DocLayout title="Wazuh SysCollector Database Schema" breadcrumbs={[{ label: "SysCollector Database" }]}>
      <div className="space-y-8">
        {/* Overview */}
        <section>
          <h2 className="text-3xl font-bold text-foreground mb-4">Overview</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Syscollector uses a SQLite database with multiple tables to store different types of system inventory data.
            Each table is designed to track specific system components and their changes over time. The schema is
            defined in{" "}
            <code className="bg-muted px-2 py-1 rounded">
              src/wazuh_modules/syscollector/src/syscollectorTablesDef.hpp
            </code>
            .
          </p>
        </section>

        {/* Database Tables */}
        <section>
          <h2 className="text-3xl font-bold text-foreground mb-6">Database Tables</h2>

          <div className="space-y-6">
            {/* OS Info */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-xl font-semibold text-foreground mb-3">
                Operating System Information (dbsync_osinfo)
              </h3>
              <p className="text-muted-foreground mb-4">Stores operating system details and characteristics.</p>
              <div className="bg-muted rounded-lg p-4 overflow-x-auto">
                <code className="text-sm text-foreground whitespace-pre">
                  {`CREATE TABLE dbsync_osinfo (
  hostname TEXT,
  architecture TEXT,
  os_name TEXT,
  os_version TEXT,
  os_codename TEXT,
  os_major TEXT,
  os_minor TEXT,
  os_patch TEXT,
  os_build TEXT,
  os_platform TEXT,
  os_kernel_name TEXT,
  os_kernel_release TEXT,
  os_kernel_version TEXT,
  os_distribution_release TEXT,
  os_full TEXT,
  checksum TEXT,
  PRIMARY KEY (os_name)
) WITHOUT ROWID;`}
                </code>
              </div>
              <div className="mt-4 bg-background rounded-lg p-4">
                <p className="font-semibold text-foreground mb-2">Key Fields:</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground text-sm">
                  <li>
                    <code className="bg-muted px-1 rounded">os_name</code>: Primary key identifying the operating system
                  </li>
                  <li>
                    <code className="bg-muted px-1 rounded">checksum</code>: Hash for change detection
                  </li>
                  <li>Various OS-specific version and build information</li>
                </ul>
              </div>
            </div>

            {/* Hardware Info */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-xl font-semibold text-foreground mb-3">Hardware Information (dbsync_hwinfo)</h3>
              <p className="text-muted-foreground mb-4">Stores hardware specifications and configuration.</p>
              <div className="bg-muted rounded-lg p-4 overflow-x-auto">
                <code className="text-sm text-foreground whitespace-pre">
                  {`CREATE TABLE dbsync_hwinfo (
  serial_number TEXT,
  cpu_name TEXT,
  cpu_cores INTEGER,
  cpu_speed DOUBLE,
  memory_total INTEGER,
  memory_free INTEGER,
  memory_used INTEGER,
  checksum TEXT,
  PRIMARY KEY (serial_number)
) WITHOUT ROWID;`}
                </code>
              </div>
              <div className="mt-4 bg-background rounded-lg p-4">
                <p className="font-semibold text-foreground mb-2">Key Fields:</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground text-sm">
                  <li>
                    <code className="bg-muted px-1 rounded">serial_number</code>: Primary key identifying hardware
                    system
                  </li>
                  <li>
                    <code className="bg-muted px-1 rounded">cpu_*</code>: CPU-related specifications
                  </li>
                  <li>
                    <code className="bg-muted px-1 rounded">memory_*</code>: Memory usage information in bytes
                  </li>
                </ul>
              </div>
            </div>

            {/* Software Packages */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-xl font-semibold text-foreground mb-3">Software Packages (dbsync_packages)</h3>
              <p className="text-muted-foreground mb-4">Stores installed software packages and their metadata.</p>
              <div className="bg-muted rounded-lg p-4 overflow-x-auto">
                <code className="text-sm text-foreground whitespace-pre">
                  {`CREATE TABLE dbsync_packages (
  name TEXT,
  version TEXT,
  vendor TEXT,
  installed TEXT,
  path TEXT,
  architecture TEXT,
  category TEXT,
  description TEXT,
  size BIGINT,
  priority TEXT,
  multiarch TEXT,
  source TEXT,
  type TEXT,
  checksum TEXT,
  PRIMARY KEY (name, version, architecture, type, path)
) WITHOUT ROWID;`}
                </code>
              </div>
              <div className="mt-4 bg-background rounded-lg p-4">
                <p className="font-semibold text-foreground mb-2">Key Fields:</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground text-sm">
                  <li>Composite primary key: (name, version, architecture, type, path)</li>
                  <li>
                    <code className="bg-muted px-1 rounded">size</code>: Package size in bytes
                  </li>
                  <li>
                    <code className="bg-muted px-1 rounded">installed</code>: Installation timestamp
                  </li>
                  <li>
                    <code className="bg-muted px-1 rounded">type</code>: Package type (rpm, deb, msi, etc.)
                  </li>
                </ul>
              </div>
            </div>

            {/* Network Interfaces */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-xl font-semibold text-foreground mb-3">Network Interfaces (dbsync_network_iface)</h3>
              <p className="text-muted-foreground mb-4">Stores network interface configuration and statistics.</p>
              <div className="bg-muted rounded-lg p-4 overflow-x-auto">
                <code className="text-sm text-foreground whitespace-pre">
                  {`CREATE TABLE dbsync_network_iface (
  interface_name TEXT,
  interface_alias TEXT,
  interface_type TEXT,
  interface_state TEXT,
  interface_mtu INTEGER,
  host_mac TEXT,
  host_network_egress_packages INTEGER,
  host_network_ingress_packages INTEGER,
  host_network_egress_bytes INTEGER,
  host_network_ingress_bytes INTEGER,
  host_network_egress_errors INTEGER,
  host_network_ingress_errors INTEGER,
  host_network_egress_drops INTEGER,
  host_network_ingress_drops INTEGER,
  checksum TEXT,
  PRIMARY KEY (interface_name, interface_alias, interface_type)
) WITHOUT ROWID;`}
                </code>
              </div>
              <div className="mt-4 bg-background rounded-lg p-4">
                <p className="font-semibold text-foreground mb-2">Key Fields:</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground text-sm">
                  <li>Composite primary key: (interface_name, interface_alias, interface_type)</li>
                  <li>Traffic statistics: packets, bytes, errors, drops (ingress/egress)</li>
                </ul>
              </div>
            </div>

            {/* Running Processes */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-xl font-semibold text-foreground mb-3">Running Processes (dbsync_processes)</h3>
              <p className="text-muted-foreground mb-4">Stores information about running processes.</p>
              <div className="bg-muted rounded-lg p-4 overflow-x-auto">
                <code className="text-sm text-foreground whitespace-pre">
                  {`CREATE TABLE dbsync_processes (
  pid TEXT,
  name TEXT,
  state TEXT,
  parent_pid BIGINT,
  utime BIGINT,
  stime BIGINT,
  command_line TEXT,
  args TEXT,
  args_count BIGINT,
  start BIGINT,
  checksum TEXT,
  PRIMARY KEY (pid)
) WITHOUT ROWID;`}
                </code>
              </div>
              <div className="mt-4 bg-background rounded-lg p-4">
                <p className="font-semibold text-foreground mb-2">Key Fields:</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground text-sm">
                  <li>
                    <code className="bg-muted px-1 rounded">pid</code>: Process ID (primary key)
                  </li>
                  <li>
                    <code className="bg-muted px-1 rounded">utime/stime</code>: CPU time usage
                  </li>
                  <li>
                    <code className="bg-muted px-1 rounded">start</code>: Process start timestamp
                  </li>
                </ul>
              </div>
            </div>

            {/* Open Ports */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-xl font-semibold text-foreground mb-3">Open Ports (dbsync_ports)</h3>
              <p className="text-muted-foreground mb-4">Stores information about open ports and listening services.</p>
              <div className="bg-muted rounded-lg p-4 overflow-x-auto">
                <code className="text-sm text-foreground whitespace-pre">
                  {`CREATE TABLE dbsync_ports (
  network_transport TEXT,
  source_ip TEXT,
  source_port BIGINT,
  destination_ip TEXT,
  destination_port BIGINT,
  host_network_egress_queue BIGINT,
  host_network_ingress_queue BIGINT,
  file_inode BIGINT,
  interface_state TEXT,
  process_pid BIGINT,
  process_name TEXT,
  checksum TEXT,
  PRIMARY KEY (file_inode, network_transport, source_ip, source_port)
) WITHOUT ROWID;`}
                </code>
              </div>
              <div className="mt-4 bg-background rounded-lg p-4">
                <p className="font-semibold text-foreground mb-2">Key Fields:</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground text-sm">
                  <li>Composite primary key: (file_inode, network_transport, source_ip, source_port)</li>
                  <li>Links ports to processes via process_pid and process_name</li>
                </ul>
              </div>
            </div>

            {/* System Users */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-xl font-semibold text-foreground mb-3">System Users (dbsync_users)</h3>
              <p className="text-muted-foreground mb-4">Stores user account information and authentication details.</p>
              <div className="bg-muted rounded-lg p-4 overflow-x-auto">
                <code className="text-sm text-foreground whitespace-pre">
                  {`CREATE TABLE dbsync_users (
  user_name TEXT,
  user_full_name TEXT,
  user_home TEXT,
  user_id BIGINT,
  user_uid_signed BIGINT,
  user_uuid TEXT,
  user_groups TEXT,
  user_group_id BIGINT,
  user_group_id_signed BIGINT,
  user_created DOUBLE,
  user_roles TEXT,
  user_shell TEXT,
  user_type TEXT,
  user_is_hidden INTEGER,
  user_is_remote INTEGER,
  user_last_login BIGINT,
  user_auth_failed_count BIGINT,
  user_auth_failed_timestamp DOUBLE,
  user_password_last_change DOUBLE,
  user_password_expiration_date INTEGER,
  user_password_hash_algorithm TEXT,
  user_password_inactive_days INTEGER,
  user_password_max_days_between_changes INTEGER,
  user_password_min_days_between_changes INTEGER,
  user_password_status TEXT,
  user_password_warning_days_before_expiration INTEGER,
  process_pid BIGINT,
  host_ip TEXT,
  login_status INTEGER,
  login_tty TEXT,
  login_type TEXT,
  checksum TEXT,
  PRIMARY KEY (user_name)
) WITHOUT ROWID;`}
                </code>
              </div>
              <div className="mt-4 bg-background rounded-lg p-4">
                <p className="font-semibold text-foreground mb-2">Key Fields:</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground text-sm">
                  <li>
                    <code className="bg-muted px-1 rounded">user_name</code>: Primary key
                  </li>
                  <li>Extensive password policy and authentication tracking</li>
                  <li>Login session information</li>
                </ul>
              </div>
            </div>

            {/* Additional Tables Summary */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-xl font-semibold text-foreground mb-3">Additional Tables</h3>
              <div className="space-y-3">
                <div className="bg-background rounded-lg p-4">
                  <p className="font-semibold text-foreground mb-1">dbsync_groups</p>
                  <p className="text-sm text-muted-foreground">Stores system group information and membership</p>
                </div>
                <div className="bg-background rounded-lg p-4">
                  <p className="font-semibold text-foreground mb-1">dbsync_services</p>
                  <p className="text-sm text-muted-foreground">Stores system service configuration and status</p>
                </div>
                <div className="bg-background rounded-lg p-4">
                  <p className="font-semibold text-foreground mb-1">dbsync_browser_extensions</p>
                  <p className="text-sm text-muted-foreground">
                    Stores browser extension information across different browsers and user profiles
                  </p>
                </div>
                <div className="bg-background rounded-lg p-4">
                  <p className="font-semibold text-foreground mb-1">dbsync_hotfixes</p>
                  <p className="text-sm text-muted-foreground">Stores Windows system hotfix/patch information</p>
                </div>
                <div className="bg-background rounded-lg p-4">
                  <p className="font-semibold text-foreground mb-1">dbsync_network_protocol</p>
                  <p className="text-sm text-muted-foreground">Stores network protocol settings per interface</p>
                </div>
                <div className="bg-background rounded-lg p-4">
                  <p className="font-semibold text-foreground mb-1">dbsync_network_address</p>
                  <p className="text-sm text-muted-foreground">Stores IP address assignments per interface</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </DocLayout>
  )
}
