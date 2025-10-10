import { DocLayout } from "@/components/doc-layout"
import { ExpandableImage } from "@/components/expandable-image"

export default function ToolsPage() {
  return (
    <DocLayout title="Tools Overview" breadcrumbs={[{ label: "Tools Overview" }]}>
      <div className="space-y-6">
        <p className="text-muted-foreground leading-relaxed">
          This page provides a comprehensive overview of all Wazuh tools, their descriptions, and supported
          installations.
        </p>
<ExpandableImage
            src="/tool.png"
            alt="Wazuh Agent Architecture"
            caption="Wazuh Agent Architecture - Shows agent modules and data flow"
            className="my-6"
          />
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Tool</th>
                <th>Description</th>
                <th>Supported Installations</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <code>wazuh-control</code>
                </td>
                <td>Manages the status of Wazuh processes</td>
                <td>manager, agent</td>
              </tr>
              <tr>
                <td>
                  <code>agent-auth</code>
                </td>
                <td>Adds agents to a Wazuh manager</td>
                <td>agent</td>
              </tr>
              <tr>
                <td>
                  <code>agent_control</code>
                </td>
                <td>Allows queries of the manager to get information about any agent</td>
                <td>manager</td>
              </tr>
              <tr>
                <td>
                  <code>manage_agents</code>
                </td>
                <td>Provides an interface to handle authentication keys for agents</td>
                <td>manager, agent</td>
              </tr>
              <tr>
                <td>
                  <code>wazuh-logtest</code>
                </td>
                <td>Allows testing and verification of rules against provided log records</td>
                <td>manager</td>
              </tr>
              <tr>
                <td>
                  <code>clear_stats</code>
                </td>
                <td>Clears the events stats</td>
                <td>manager</td>
              </tr>
              <tr>
                <td>
                  <code>wazuh-regex</code>
                </td>
                <td>Validates a regex expression</td>
                <td>manager</td>
              </tr>
              <tr>
                <td>
                  <code>rbac_control</code>
                </td>
                <td>Manage API RBAC resources and reset RBAC DB</td>
                <td>manager</td>
              </tr>
              <tr>
                <td>
                  <code>update_ruleset</code>
                </td>
                <td>Update Decoders, Rules and Rootchecks (Deprecated since version 4.2)</td>
                <td>manager</td>
              </tr>
              <tr>
                <td>
                  <code>verify-agent-conf</code>
                </td>
                <td>Verifies the Wazuh agent.conf configuration</td>
                <td>manager</td>
              </tr>
              <tr>
                <td>
                  <code>agent_groups</code>
                </td>
                <td>Manages and assigns groups</td>
                <td>manager</td>
              </tr>
              <tr>
                <td>
                  <code>agent_upgrade</code>
                </td>
                <td>List outdated agents and upgrade them</td>
                <td>manager</td>
              </tr>
              <tr>
                <td>
                  <code>cluster_control</code>
                </td>
                <td>Manages and retrieves cluster information</td>
                <td>manager</td>
              </tr>
              <tr>
                <td>
                  <code>fim_migrate</code>
                </td>
                <td>Migrates older FIM databases to Wazuh-DB</td>
                <td>manager</td>
              </tr>
              <tr>
                <td>
                  <code>wazuh-keystore</code>
                </td>
                <td>Stores sensitive information for increased security</td>
                <td>manager</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded mt-8">
          <p className="text-sm text-foreground">
            <strong>Deprecation Notice:</strong> The <code>update_ruleset</code> tool has been deprecated since version
            4.2. Please use alternative methods for updating decoders, rules, and rootchecks.
          </p>
        </div>
      </div>
    </DocLayout>
  )
}
