import { DocLayout } from "@/components/doc-layout"

export default function ArtifactsPage() {
  return (
    <DocLayout title="Installed Artifacts" breadcrumbs={[{ label: "Installed Artifacts" }]}>
      <div className="space-y-8">
        <p className="text-muted-foreground leading-relaxed">
          This page provides detailed information about the files and directories installed by Wazuh on both agents and
          managers, including actual terminal outputs showing the directory structure and contents.
        </p>

        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">Main Directory Structure</h2>
          <p className="text-muted-foreground mb-4">
            The main Wazuh installation directory{" "}
            <code className="text-sm bg-muted px-1.5 py-0.5 rounded">/var/ossec</code> contains the following structure:
          </p>
          <div className="bg-slate-950 text-slate-50 p-4 rounded-lg font-mono text-sm overflow-x-auto">
            <div className="text-emerald-400">$ ls /var/ossec</div>
            <div className="mt-2">
              VERSION.json agentless backup etc integrations logs ruleset templates var
              <br />
              active-response api bin framework lib queue stats tmp wodles
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">Wazuh Agent - Linux</h2>

          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-3">active-response/</h3>
              <p className="text-muted-foreground mb-3">
                Contains scripts used for active response like blocking IP, firewall drop, host-deny, firewall actions,
                and restart Wazuh.
              </p>
              <div className="bg-slate-950 text-slate-50 p-4 rounded-lg font-mono text-sm overflow-x-auto">
                <div className="text-emerald-400">$ ls /var/ossec/active-response</div>
                <div className="mt-2">bin</div>
                <div className="text-emerald-400 mt-3">$ ls /var/ossec/active-response/bin</div>
                <div className="mt-2">
                  default-firewall-drop firewalld-drop host-deny ipfw kaspersky kaspersky.py npf
                  <br />
                  disable-account firewall-drop ip-customblock pf restart-wazuh restart.sh route-null wazuh-slack
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-foreground mb-3">agentless/</h3>
              <p className="text-muted-foreground mb-3">
                Contains files for SSH into agents without needing to install an agent if required.
              </p>
              <div className="bg-slate-950 text-slate-50 p-4 rounded-lg font-mono text-sm overflow-x-auto">
                <div className="text-emerald-400">$ ls /var/ossec/agentless</div>
                <div className="mt-2">
                  main.exp register_host.sh ssh.exp ssh_asa-fwsmconfig_diff ssh_foundry_diff
                  <br />
                  ssh_integrity_check_bsd ssh_integrity_check_linux sshlogin.exp ssh_nopass.exp
                  <br />
                  ssh_pixconfig_diff su.exp
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-foreground mb-3">bin/</h3>
              <p className="text-muted-foreground mb-3">
                Collection of binaries required for Wazuh to operate. Key binaries include:
              </p>
              <div className="bg-slate-950 text-slate-50 p-4 rounded-lg font-mono text-sm overflow-x-auto mb-4">
                <div className="text-emerald-400">$ ls /var/ossec/bin</div>
                <div className="mt-2">
                  agent-auth manage_agents wazuh-agentd wazuh-control wazuh-execd wazuh-logcollector wazuh-modulesd
                  wazuh-syscheckd
                </div>
              </div>
              <div className="bg-card border border-border rounded-lg p-4 space-y-3">
                <div>
                  <h4 className="font-semibold text-foreground">agent-auth</h4>
                  <p className="text-sm text-muted-foreground">Binary used for agent enrollment process.</p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">manage-agent</h4>
                  <p className="text-sm text-muted-foreground">
                    Binary used to interact, list, and manage agents within the system.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">wazuh-agentd</h4>
                  <p className="text-sm text-muted-foreground">
                    Responsible for accepting events from other modules and forwarding them to the manager.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">wazuh-control</h4>
                  <p className="text-sm text-muted-foreground">
                    Responsible for starting, stopping, and restarting other processes like agentd.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">wazuh-execd</h4>
                  <p className="text-sm text-muted-foreground">
                    Responsible for executing commands and managing responses from commands.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">wazuh-logcollectord</h4>
                  <p className="text-sm text-muted-foreground">
                    Responsible for collecting logs from files and event manager systems.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">wazuh-modulesd</h4>
                  <p className="text-sm text-muted-foreground">
                    Responsible for managing external modules like wodles integrated to the agent for more data
                    provision.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">wazuh-syscheckd</h4>
                  <p className="text-sm text-muted-foreground">
                    Responsible for managing file integrity monitoring, malware detection, and SCA on the system.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-foreground mb-3">etc/</h3>
              <p className="text-muted-foreground mb-3">
                Contains the main configuration files for the whole Wazuh agent application:
              </p>
              <div className="bg-slate-950 text-slate-50 p-4 rounded-lg font-mono text-sm overflow-x-auto mb-4">
                <div className="text-emerald-400">$ ls /var/ossec/etc</div>
                <div className="mt-2">
                  client.keys internal_options.conf local_internal_options.conf localtime ossec.conf shared wpk_root.pem
                </div>
              </div>
              <div className="bg-card border border-border rounded-lg p-4 space-y-3">
                <div>
                  <h4 className="font-semibold text-foreground">client.keys</h4>
                  <p className="text-sm text-muted-foreground">
                    Stores the client key generated during agent enrollment, used for authentication and encryption
                    between agent and manager.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">internal_options.conf</h4>
                  <p className="text-sm text-muted-foreground">
                    Used to fine-tune debugging, verbosity, and low-level operational parameters of agent processes.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">ossec.conf</h4>
                  <p className="text-sm text-muted-foreground">
                    Main configuration file defining fundamental operational behavior, security policies, and which
                    modules are enabled.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">shared/</h4>
                  <p className="text-sm text-muted-foreground">
                    Mechanism for centralized management, containing merged.mg and agent.conf files for group-specific
                    policies.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-foreground mb-3">lib/</h3>
              <p className="text-muted-foreground mb-3">
                Library directory storing all dynamically linked shared object files (.so) necessary for agent
                processes:
              </p>
              <div className="bg-slate-950 text-slate-50 p-4 rounded-lg font-mono text-sm overflow-x-auto mb-4">
                <div className="text-emerald-400">$ ls /var/ossec/lib</div>
                <div className="mt-2">
                  libbpf.so libcontent_manager.so libdbsync.so libfimdb.so libfimebpf.so libgcc_s.so.1
                  <br />
                  libindexer_connector.so libjemalloc.so.2 libpython3.10.so.1.0 librocksdb.so.8
                  <br />
                  librouter.so librsync.so libstdc++.so.6 libsyscollector.so libsysinfo.so
                  <br />
                  libvulnerability_scanner.so libwazuhext.so libwazuhshared.so modern.bpf.o
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="text-sm">
                  <thead>
                    <tr>
                      <th>Library</th>
                      <th>Purpose</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <code>libbpf.so</code>
                      </td>
                      <td>Functions for working with BPF programs for kernel-level monitoring</td>
                    </tr>
                    <tr>
                      <td>
                        <code>libfimdb.so</code>
                      </td>
                      <td>File Integrity Monitoring database API</td>
                    </tr>
                    <tr>
                      <td>
                        <code>libsysinfo.so</code>
                      </td>
                      <td>Functions for gathering system inventory and configuration data</td>
                    </tr>
                    <tr>
                      <td>
                        <code>libwazuhshared.so</code>
                      </td>
                      <td>Common, reusable functions shared across Wazuh daemons</td>
                    </tr>
                    <tr>
                      <td>
                        <code>libdbsync.so</code>
                      </td>
                      <td>Logic for synchronizing data between Wazuh components</td>
                    </tr>
                    <tr>
                      <td>
                        <code>libsyscollector.so</code>
                      </td>
                      <td>Core functions for Syscollector module to gather system inventory</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-foreground mb-3">queue/</h3>
              <p className="text-muted-foreground mb-3">
                Stores temporary data, pending events, and inter-process communication files. Key subdirectories:
              </p>
              <div className="bg-slate-950 text-slate-50 p-4 rounded-lg font-mono text-sm overflow-x-auto mb-4">
                <div className="text-emerald-400">$ ls /var/ossec/queue</div>
                <div className="mt-2">
                  agentless alerts db fim indexer logcollector router syscollector vd
                  <br />
                  agents-timestamp cluster diff fts keystore rids sockets tasks vd_updater
                </div>
              </div>
              <div className="bg-card border border-border rounded-lg p-4 space-y-4">
                <div>
                  <h4 className="font-semibold text-foreground mb-2">alerts/</h4>
                  <p className="text-sm text-muted-foreground mb-2">
                    Contains special files for internal communication (cfgag, execq).
                  </p>
                  <div className="bg-slate-950 text-slate-50 p-3 rounded font-mono text-xs overflow-x-auto">
                    <div className="text-emerald-400">$ ls /var/ossec/queue/alerts</div>
                    <div className="mt-1">cfgag execq</div>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">diff/</h4>
                  <p className="text-sm text-muted-foreground">
                    Temporarily holds difference data for files monitored by FIM module.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">fim/</h4>
                  <p className="text-sm text-muted-foreground mb-2">
                    Contains database for file and registry monitoring.
                  </p>
                  <div className="bg-slate-950 text-slate-50 p-3 rounded font-mono text-xs overflow-x-auto">
                    <div className="text-emerald-400">$ ls /var/ossec/queue/fim/db</div>
                    <div className="mt-1">fim.db fim.db-journal</div>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">logcollector/</h4>
                  <p className="text-sm text-muted-foreground mb-2">
                    Detailed information about files that logs are collected from.
                  </p>
                  <div className="bg-slate-950 text-slate-50 p-3 rounded font-mono text-xs overflow-x-auto">
                    <div className="text-emerald-400">$ ls /var/ossec/queue/logcollector</div>
                    <div className="mt-1">file_status.json</div>
                    <div className="text-emerald-400 mt-2">$ cat /var/ossec/queue/logcollector/file_status.json</div>
                    <div className="mt-1 text-slate-300">
                      {`{"files":[`}
                      <br />
                      {`  {"path":"/var/log/dpkg.log","hash":"cb26eef1811be92d39158f00eb06263096d74101","offset":"14755"},`}
                      <br />
                      {`  {"path":"/var/ossec/logs/active-responses.log","hash":"1be770a33168741a6fa6153ac4391d177b2f17ea5","offset":"73"},`}
                      <br />
                      {`  {"path":"/var/log/nginx/error.log","hash":"da39a3ee5e6b4b0d3255bfef95601890afd80709","offset":"0"},`}
                      <br />
                      {`  {"path":"/var/log/apache2/error.log","hash":"da39a3ee5e6b4b0d3255bfef95601890afd80709","offset":"0"},`}
                      <br />
                      {`  {"path":"/var/log/nginx/access.log","hash":"da39a3ee5e6b4b0d3255bfef95601890afd80709","offset":"0"},`}
                      <br />
                      {`  {"path":"/var/log/apache2/access.log","hash":"da39a3ee5e6b4b0d3255bfef95601890afd80709","offset":"0"}`}
                      <br />
                      {`],`}
                      <br />
                      {`"journald":{"timestamp":"1757075728253365"}}`}
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">rids/</h4>
                  <p className="text-sm text-muted-foreground mb-2">
                    Contains agent IDs and sender counter information.
                  </p>
                  <div className="bg-slate-950 text-slate-50 p-3 rounded font-mono text-xs overflow-x-auto">
                    <div className="text-emerald-400">$ ls /var/ossec/queue/rids</div>
                    <div className="mt-1">001 sender_counter</div>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">sockets/</h4>
                  <p className="text-sm text-muted-foreground mb-2">
                    Unix domain sockets for inter-process communication between daemons.
                  </p>
                  <div className="bg-slate-950 text-slate-50 p-3 rounded font-mono text-xs overflow-x-auto">
                    <div className="text-emerald-400">$ ls /var/ossec/queue/sockets</div>
                    <div className="mt-1">com control logcollector queue syscheck upgrade wmodules</div>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">syscollector/</h4>
                  <p className="text-sm text-muted-foreground mb-2">System collector database and configuration.</p>
                  <div className="bg-slate-950 text-slate-50 p-3 rounded font-mono text-xs overflow-x-auto">
                    <div className="text-emerald-400">$ ls /var/ossec/queue/syscollector</div>
                    <div className="mt-1">db norm_config.json</div>
                    <div className="text-emerald-400 mt-2">$ ls /var/ossec/queue/syscollector/db</div>
                    <div className="mt-1">local.db local.db-journal</div>
                    <div className="text-emerald-400 mt-2">
                      $ sqlite3 /var/ossec/queue/syscollector/db/local.db ".tables"
                    </div>
                    <div className="mt-1">
                      dbsync_hotfixes dbsync_network_iface dbsync_packages
                      <br />
                      dbsync_hwinfo dbsync_network_protocol dbsync_ports
                      <br />
                      dbsync_network_address dbsync_osinfo dbsync_processes
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-foreground mb-3">logs/</h3>
              <p className="text-muted-foreground mb-3">Contains log files for the Wazuh agent.</p>
              <div className="bg-slate-950 text-slate-50 p-4 rounded-lg font-mono text-sm overflow-x-auto">
                <div className="text-emerald-400">$ ls /var/ossec/logs</div>
                <div className="mt-2">active-responses.log ossec.log wazuh</div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-foreground mb-3">ruleset/</h3>
              <p className="text-muted-foreground mb-3">
                Contains the list of CIS baselines to compare system configurations.
              </p>
              <div className="bg-slate-950 text-slate-50 p-4 rounded-lg font-mono text-sm overflow-x-auto">
                <div className="text-emerald-400">$ ls /var/ossec/ruleset</div>
                <div className="mt-2">decoders rules sca</div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-foreground mb-3">wodles/</h3>
              <p className="text-muted-foreground mb-3">
                Contains additional data providers. By default includes modules for Google Cloud, Amazon Cloud, Docker,
                and Azure.
              </p>
              <div className="bg-slate-950 text-slate-50 p-4 rounded-lg font-mono text-sm overflow-x-auto">
                <div className="text-emerald-400">$ ls /var/ossec/wodles</div>
                <div className="mt-2">aws azure docker gcloud __init__.py utils.py</div>
              </div>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">Wazuh Manager</h2>

          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-3">api/</h3>
              <p className="text-muted-foreground mb-3">
                Contains RESTful API configuration and scripts. The API configuration is found in the api.yaml file.
              </p>
              <div className="bg-slate-950 text-slate-50 p-4 rounded-lg font-mono text-sm overflow-x-auto">
                <div className="text-emerald-400">$ cd /var/ossec/api && ls</div>
                <div className="mt-2">configuration scripts</div>
                <div className="text-emerald-400 mt-2">$ ls configuration/</div>
                <div className="mt-2">api.yaml security ssl</div>
                <div className="text-emerald-400 mt-2">$ ls scripts/</div>
                <div className="mt-2">wazuh_apid.py</div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-foreground mb-3">bin/</h3>
              <p className="text-muted-foreground mb-3">Manager binaries are organized into three categories:</p>

              <div className="bg-slate-950 text-slate-50 p-4 rounded-lg font-mono text-sm overflow-x-auto mb-4">
                <div className="text-emerald-400">$ ls /var/ossec/bin</div>
                <div className="mt-2">
                  agent_control agent_groups agent_upgrade clear_stats cluster_control manage_agents rbac_control
                  verify-agent-conf
                  <br />
                  wazuh-agentlessd wazuh-analysisd wazuh-apid wazuh-authd wazuh-clusterd wazuh-control wazuh-csyslogd
                  wazuh-db
                  <br />
                  wazuh-dbd wazuh-execd wazuh-integratord wazuh-keystore wazuh-logcollector wazuh-logtest
                  wazuh-logtest-legacy
                  <br />
                  wazuh-maild wazuh-modulesd wazuh-monitord wazuh-regex wazuh-remoted wazuh-reportd wazuh-syscheckd
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-card border border-border rounded-lg p-4">
                  <h4 className="font-semibold text-foreground mb-2">Core Daemons</h4>
                  <p className="text-sm text-muted-foreground mb-2">
                    Fundamental components of the Wazuh architecture:
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                    <li>• wazuh-analysisd - Core analysis engine</li>
                    <li>• wazuh-authd - Authentication daemon for agent enrollment</li>
                    <li>• wazuh-remoted - Remote communication with agents</li>
                    <li>• wazuh-monitord - Self-monitoring process</li>
                    <li>• wazuh-integratord - External integrations management</li>
                  </ul>
                </div>

                <div className="bg-card border border-border rounded-lg p-4">
                  <h4 className="font-semibold text-foreground mb-2">Management and Control Utilities</h4>
                  <p className="text-sm text-muted-foreground mb-2">Tools for configuration and management:</p>
                  <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                    <li>• wazuh-control - Main control script</li>
                    <li>• agent_control - Manage connected agents</li>
                    <li>• manage_agents - Add, delete, and list agent keys</li>
                    <li>• cluster_control - Manage Wazuh cluster</li>
                    <li>• agent_groups - Manage agent groups</li>
                  </ul>
                </div>

                <div className="bg-card border border-border rounded-lg p-4">
                  <h4 className="font-semibold text-foreground mb-2">Database, API, and Testing Tools</h4>
                  <p className="text-sm text-muted-foreground mb-2">Tools for API, database, and testing:</p>
                  <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                    <li>• wazuh-apid - RESTful API daemon</li>
                    <li>• wazuh-db - Database client utility</li>
                    <li>• wazuh-logtest - Testing utility for rules and decoders</li>
                    <li>• wazuh-keystore - Manage encrypted secrets</li>
                  </ul>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-foreground mb-3">etc/</h3>
              <p className="text-muted-foreground mb-3">Contains the main configuration files for the Wazuh manager:</p>
              <div className="bg-slate-950 text-slate-50 p-4 rounded-lg font-mono text-sm overflow-x-auto">
                <div className="text-emerald-400">$ ls /var/ossec/etc</div>
                <div className="mt-2">
                  client.keys internal_options.conf local_internal_options.conf ossec.conf rules sslmanager.cert
                  <br />
                  decoders lists localtime rootcheck shared sslmanager.key
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-foreground mb-3">framework/</h3>
              <p className="text-muted-foreground mb-3">
                Contains Python-based components that power the Manager's high-level functionality:
              </p>
              <div className="bg-slate-950 text-slate-50 p-4 rounded-lg font-mono text-sm overflow-x-auto mb-4">
                <div className="text-emerald-400">$ ls /var/ossec/framework</div>
                <div className="mt-2">python scripts wazuh</div>
              </div>
              <div className="bg-card border border-border rounded-lg p-4">
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>
                    • <strong>python/</strong> - Python packages and dependencies
                  </li>
                  <li>
                    • <strong>scripts/</strong> - Utility scripts for maintenance and setup
                  </li>
                  <li>
                    • <strong>wazuh/</strong> - Core Python code for API and Cluster Daemon
                  </li>
                </ul>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-foreground mb-3">integrations/</h3>
              <p className="text-muted-foreground mb-3">
                Contains code for integrating Wazuh with third-party APIs. Includes bash and Python scripts.
              </p>
              <div className="bg-slate-950 text-slate-50 p-4 rounded-lg font-mono text-sm overflow-x-auto">
                <div className="text-emerald-400">$ ls /var/ossec/integrations</div>
                <div className="mt-2">
                  maltiverse_ maltiverse.py pagerduty pagerduty.py shuffle shuffle.py slack slack.py virustotal
                  virustotal.py
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-foreground mb-3">lib/</h3>
              <p className="text-muted-foreground mb-3">Manager-specific libraries including:</p>
              <div className="overflow-x-auto">
                <table className="text-sm">
                  <thead>
                    <tr>
                      <th>Library</th>
                      <th>Purpose</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <code>libindexer_connector.so</code>
                      </td>
                      <td>Manages connection to the Indexer</td>
                    </tr>
                    <tr>
                      <td>
                        <code>libvulnerability_scanner.so</code>
                      </td>
                      <td>Core library for Vulnerability Detector module</td>
                    </tr>
                    <tr>
                      <td>
                        <code>librocksdb.so.8</code>
                      </td>
                      <td>High-performance database functionality</td>
                    </tr>
                    <tr>
                      <td>
                        <code>librouter.so</code>
                      </td>
                      <td>Logic for routing events between daemons</td>
                    </tr>
                    <tr>
                      <td>
                        <code>libpython3.10.so.1.0</code>
                      </td>
                      <td>Python runtime for Framework components</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-foreground mb-3">logs/</h3>
              <p className="text-muted-foreground mb-3">
                Contains log files for the Wazuh manager, including additional logs for API, cluster, and integrations.
              </p>
              <div className="bg-slate-950 text-slate-50 p-4 rounded-lg font-mono text-sm overflow-x-auto">
                <div className="text-emerald-400">$ ls /var/ossec/logs</div>
                <div className="mt-2">
                  active-responses.log alerts api api.log archives cluster cluster.log firewall
                  <br />
                  integrations.log ossec.log wazuh
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="bg-blue-50 border-l-4 border-primary p-4 rounded">
          <p className="text-sm text-foreground">
            <strong>Note:</strong> Wazuh processes communicate through databases, files, Unix sockets, and TCP sockets.
            The file structure is designed for efficient inter-process communication and data management.
          </p>
        </div>
      </div>
    </DocLayout>
  )
}
