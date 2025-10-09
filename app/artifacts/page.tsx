import { DocLayout } from "@/components/doc-layout"

export default function ArtifactsPage() {
  return (
    <DocLayout title="Installed Artifacts" breadcrumbs={[{ label: "Installed Artifacts" }]}>
      <div className="space-y-8">
        <p className="text-muted-foreground leading-relaxed">
          This page provides detailed information about the files and directories installed by Wazuh on both agents and
          managers.
        </p>

        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">Wazuh Agent - Linux</h2>

          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-3">active-response/</h3>
              <p className="text-muted-foreground">
                Contains scripts used for active response like blocking IP, firewall drop, host-deny, firewall actions,
                and restart Wazuh.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-foreground mb-3">agentless/</h3>
              <p className="text-muted-foreground">
                Contains files for SSH into agents without needing to install an agent if required.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-foreground mb-3">bin/</h3>
              <p className="text-muted-foreground mb-3">
                Collection of binaries required for Wazuh to operate. Key binaries include:
              </p>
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
              <div className="bg-card border border-border rounded-lg p-4 space-y-3">
                <div>
                  <h4 className="font-semibold text-foreground">alerts/</h4>
                  <p className="text-sm text-muted-foreground">
                    Contains special files for internal communication (cfgag, execq).
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">diff/</h4>
                  <p className="text-sm text-muted-foreground">
                    Temporarily holds difference data for files monitored by FIM module.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">fim/</h4>
                  <p className="text-sm text-muted-foreground">Contains database for file and registry monitoring.</p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">logcollector/</h4>
                  <p className="text-sm text-muted-foreground">
                    Detailed information about files that logs are collected from.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">sockets/</h4>
                  <p className="text-sm text-muted-foreground">
                    Unix domain sockets for inter-process communication between daemons.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-foreground mb-3">rulesets/</h3>
              <p className="text-muted-foreground">
                Contains the list of CIS baselines to compare system configurations.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-foreground mb-3">wodles/</h3>
              <p className="text-muted-foreground">
                Contains additional data providers. By default includes modules for Google Cloud, Amazon Cloud, Docker,
                and Azure.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">Wazuh Manager</h2>

          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-3">api/</h3>
              <p className="text-muted-foreground">
                Contains RESTful API configuration and scripts. The API configuration is found in the api.yaml file.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-foreground mb-3">bin/</h3>
              <p className="text-muted-foreground mb-3">Manager binaries are organized into three categories:</p>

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
              <h3 className="text-xl font-semibold text-foreground mb-3">framework/</h3>
              <p className="text-muted-foreground mb-3">
                Contains Python-based components that power the Manager's high-level functionality:
              </p>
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
              <p className="text-muted-foreground">
                Contains code for integrating Wazuh with third-party APIs. Includes bash and Python scripts.
              </p>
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
