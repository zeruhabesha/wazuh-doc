import { DocLayout } from "@/components/doc-layout"
import { ExpandableImage } from "@/components/expandable-image"

export default function DaemonsPage() {
  return (
    <DocLayout title="Daemons Overview" breadcrumbs={[{ label: "Daemons Overview" }]}>
      <div className="space-y-6">
        <p className="text-muted-foreground leading-relaxed">
          This page provides a comprehensive overview of all Wazuh daemons, their descriptions, and supported
          installations.
        </p>
<ExpandableImage
            src="/daemon.png"
            alt="Wazuh Agent Architecture"
            caption="Wazuh Agent Architecture - Shows agent modules and data flow"
            className="my-6"
          />
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Daemon</th>
                <th>Description</th>
                <th>Supported Installations</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <code>wazuh-agentd</code>
                </td>
                <td>Client side daemon that communicates with the server</td>
                <td>agent</td>
              </tr>
              <tr>
                <td>
                  <code>wazuh-agentlessd</code>
                </td>
                <td>Runs integrity checking on systems where no agent is installed</td>
                <td>manager</td>
              </tr>
              <tr>
                <td>
                  <code>wazuh-analysisd</code>
                </td>
                <td>Receives log messages and compares them to the rules</td>
                <td>manager</td>
              </tr>
              <tr>
                <td>
                  <code>wazuh-authd</code>
                </td>
                <td>Adds agents to the Wazuh manager</td>
                <td>manager</td>
              </tr>
              <tr>
                <td>
                  <code>wazuh-csyslogd</code>
                </td>
                <td>Forwards Wazuh alerts via syslog</td>
                <td>manager</td>
              </tr>
              <tr>
                <td>
                  <code>wazuh-dbd</code>
                </td>
                <td>Inserts alert logs into a database</td>
                <td>manager</td>
              </tr>
              <tr>
                <td>
                  <code>wazuh-execd</code>
                </td>
                <td>Executes active responses</td>
                <td>manager, agent</td>
              </tr>
              <tr>
                <td>
                  <code>wazuh-logcollector</code>
                </td>
                <td>Monitors configured files and commands for new log messages</td>
                <td>manager, agent</td>
              </tr>
              <tr>
                <td>
                  <code>wazuh-maild</code>
                </td>
                <td>Sends Wazuh alerts via email</td>
                <td>manager</td>
              </tr>
              <tr>
                <td>
                  <code>wazuh-monitord</code>
                </td>
                <td>Monitors agent connectivity and compresses log files</td>
                <td>manager</td>
              </tr>
              <tr>
                <td>
                  <code>wazuh-remoted</code>
                </td>
                <td>Communicates with agents</td>
                <td>manager</td>
              </tr>
              <tr>
                <td>
                  <code>wazuh-reportd</code>
                </td>
                <td>Creates reports from Wazuh alerts</td>
                <td>manager</td>
              </tr>
              <tr>
                <td>
                  <code>wazuh-syscheckd</code>
                </td>
                <td>Checks configured files for security changes</td>
                <td>manager, agent</td>
              </tr>
              <tr>
                <td>
                  <code>wazuh-clusterd</code>
                </td>
                <td>Manages the Wazuh cluster manager</td>
                <td>manager</td>
              </tr>
              <tr>
                <td>
                  <code>wazuh-modulesd</code>
                </td>
                <td>Manages the Wazuh modules</td>
                <td>manager, agent</td>
              </tr>
              <tr>
                <td>
                  <code>wazuh-db</code>
                </td>
                <td>Manages the Wazuh database</td>
                <td>manager</td>
              </tr>
              <tr>
                <td>
                  <code>wazuh-integratord</code>
                </td>
                <td>Allows Wazuh to connect to external APIs and alerting tools</td>
                <td>manager</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="bg-blue-50 border-l-4 border-primary p-4 rounded mt-8">
          <p className="text-sm text-foreground">
            <strong>Note:</strong> Each daemon serves a specific purpose in the Wazuh ecosystem. Manager daemons run on
            the Wazuh server, while agent daemons run on monitored endpoints.
          </p>
        </div>
      </div>
    </DocLayout>
  )
}
