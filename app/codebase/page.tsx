import { DocLayout } from "@/components/doc-layout"
import { Folder, FileCode } from "lucide-react"

export default function CodebasePage() {
  return (
    <DocLayout title="Codebase Structure" breadcrumbs={[{ label: "Codebase Structure" }]}>
      <div className="space-y-8">
        <p className="text-muted-foreground leading-relaxed">
          This page provides a detailed overview of the Wazuh codebase folder structure and organization.
        </p>

        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
            <Folder className="w-6 h-6 text-primary" />
            Root Level Directories
          </h2>

          <div className="space-y-4">
            <div className="bg-card border border-border rounded-lg p-4">
              <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                <FileCode className="w-4 h-4 text-muted-foreground" />
                .github/
              </h3>
              <p className="text-muted-foreground">
                Used to store GitHub related information like contributors, pull request format, etc.
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg p-4">
              <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                <FileCode className="w-4 h-4 text-muted-foreground" />
                api/
              </h3>
              <p className="text-muted-foreground mb-3">
                Contains the RESTful API part of the whole project. The entire API is implemented using Python.
              </p>
              <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                <li>
                  <strong>api/</strong> - The whole API code with configuration, controllers, models, spec, and tests
                </li>
                <li>
                  <strong>scripts/</strong> - API installation scripts including SSL/TLS configuration
                </li>
                <li>
                  <strong>service/</strong> - Contains backup and restore scripts
                </li>
                <li>
                  <strong>test/</strong> - Used for testing the application
                </li>
                <li>
                  <strong>tools/env/</strong> - Used for development of the application
                </li>
              </ul>
            </div>

            <div className="bg-card border border-border rounded-lg p-4">
              <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                <FileCode className="w-4 h-4 text-muted-foreground" />
                framework/
              </h3>
              <p className="text-muted-foreground">
                The whole Python-based framework for the application. Other code like the API is based on it.
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg p-4">
              <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                <FileCode className="w-4 h-4 text-muted-foreground" />
                extensions/
              </h3>
              <p className="text-muted-foreground">
                Extensions for integration with Elasticsearch, Filebeat, Logstash, and Splunk.
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg p-4">
              <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                <FileCode className="w-4 h-4 text-muted-foreground" />
                etc/
              </h3>
              <p className="text-muted-foreground">Template configuration for different components.</p>
            </div>

            <div className="bg-card border border-border rounded-lg p-4">
              <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                <FileCode className="w-4 h-4 text-muted-foreground" />
                packages/
              </h3>
              <p className="text-muted-foreground">
                Scripts used to automate the process of building packages for architectures like Debian, Red Hat,
                Windows, macOS.
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg p-4">
              <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                <FileCode className="w-4 h-4 text-muted-foreground" />
                rulesets/
              </h3>
              <p className="text-muted-foreground">Rulesets managed by Wazuh like SCA rules.</p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">src/ Directory - Core Components</h2>

          <div className="space-y-4">
            <div className="bg-card border border-border rounded-lg p-4">
              <h3 className="font-semibold text-foreground mb-2">active-response/</h3>
              <p className="text-muted-foreground mb-2">
                Contains code used to take active responses. This code is triggered by the Wazuh manager and executed at
                the agent side. After compilation, the code is found in <code>/var/ossec/active-response/bin</code>.
              </p>
              <p className="text-sm text-muted-foreground">
                Includes: disable-account.c, firewall-drop.c, host-deny.c, IP-custom-block.c, Kaspersky.c,
                restart-wazuh.c, route-null.c, and firewall utilities.
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg p-4">
              <h3 className="font-semibold text-foreground mb-2">addagent/</h3>
              <p className="text-muted-foreground">
                Converted into the manage_agent file in <code>/var/ossec/bin</code> folder. Performs managing (add,
                list) of agents and managing of agent keys.
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg p-4">
              <h3 className="font-semibold text-foreground mb-2">alert_forwarder/</h3>
              <p className="text-muted-foreground">Python script used to forward alerts to the indexer.</p>
            </div>

            <div className="bg-card border border-border rounded-lg p-4">
              <h3 className="font-semibold text-foreground mb-2">client-agent/</h3>
              <p className="text-muted-foreground mb-2">
                The agent-side code which runs and performs different operations. This is the core daemon that runs on
                the monitored host, responsible for:
              </p>
              <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                <li>Communication: Manages encrypted communication with the Wazuh manager</li>
                <li>Module Control: Starts and controls various data collection modules</li>
                <li>Data Forwarding: Receives data from modules and forwards to the manager</li>
              </ul>
            </div>

            <div className="bg-card border border-border rounded-lg p-4">
              <h3 className="font-semibold text-foreground mb-2">data-provider/</h3>
              <p className="text-muted-foreground">
                Low-level implementation of data collection in C++ for sys-collector to use. Focuses on system inventory
                data collection.
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg p-4">
              <h3 className="font-semibold text-foreground mb-2">logcollector/</h3>
              <p className="text-muted-foreground">
                Collects logs from different operating system services like journal and different services like
                PostgreSQL, MySQL, macOS, and more.
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg p-4">
              <h3 className="font-semibold text-foreground mb-2">monitord/</h3>
              <p className="text-muted-foreground">
                Used for monitoring and managing agent connection state and Wazuh server internals like log compression
                and rotation.
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg p-4">
              <h3 className="font-semibold text-foreground mb-2">os_execd/</h3>
              <p className="text-muted-foreground">
                Used to perform active response. Runs on both agent and manager side. Executes responses when an event
                or alert is detected by the analysisd engine.
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg p-4">
              <h3 className="font-semibold text-foreground mb-2">remoted/</h3>
              <p className="text-muted-foreground">Mainly used for handling remote connections with agents.</p>
            </div>

            <div className="bg-card border border-border rounded-lg p-4">
              <h3 className="font-semibold text-foreground mb-2">rootcheck/</h3>
              <p className="text-muted-foreground mb-2">
                Module that runs on the Wazuh agent to detect anomalies and malware that might indicate a rootkit or
                other sophisticated threats. Performs:
              </p>
              <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                <li>Process monitoring</li>
                <li>Hidden port discovery</li>
                <li>System call validation</li>
                <li>File and directory analysis</li>
              </ul>
            </div>

            <div className="bg-card border border-border rounded-lg p-4">
              <h3 className="font-semibold text-foreground mb-2">syscheckd/</h3>
              <p className="text-muted-foreground mb-2">
                The File Integrity Monitoring (FIM) daemon that runs on the Wazuh agent. Core component responsible for:
              </p>
              <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                <li>File and directory monitoring</li>
                <li>Change detection (checksums, permissions, ownership, attributes)</li>
                <li>Event reporting to the Wazuh manager</li>
                <li>Real-time and scheduled scans</li>
              </ul>
            </div>

            <div className="bg-card border border-border rounded-lg p-4">
              <h3 className="font-semibold text-foreground mb-2">wazuh-db/</h3>
              <p className="text-muted-foreground mb-2">
                Daemon that runs on the Wazuh manager. The database manager for the Wazuh core. Main purposes:
              </p>
              <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                <li>Agent key management</li>
                <li>Agent inventory data storage</li>
                <li>FIM and Rootcheck data storage</li>
              </ul>
            </div>

            <div className="bg-card border border-border rounded-lg p-4">
              <h3 className="font-semibold text-foreground mb-2">wazuh_modules/</h3>
              <p className="text-muted-foreground">Collection of modules used by Wazuh manager and server.</p>
            </div>

            <div className="bg-card border border-border rounded-lg p-4">
              <h3 className="font-semibold text-foreground mb-2">wodles/</h3>
              <p className="text-muted-foreground mb-2">
                Data collection modules for AWS, Google Cloud, Docker, and Azure. Custom wodles can be added for systems
                not yet supported. Wazuh ships with several built-in wodles:
              </p>
              <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                <li>aws-s3 for collecting AWS-related logs</li>
                <li>syscollector for collecting system inventory data</li>
                <li>docker-listener for collecting Docker events</li>
                <li>command for executing external commands</li>
              </ul>
            </div>
          </div>
        </section>

        <div className="bg-blue-50 border-l-4 border-primary p-4 rounded">
          <p className="text-sm text-foreground">
            <strong>Note:</strong> The Wazuh codebase is primarily written in C/C++ for performance-critical components,
            with Python used for the API and framework layers. The modular architecture allows for easy extension and
            customization.
          </p>
        </div>
      </div>
    </DocLayout>
  )
}
