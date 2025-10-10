import { DocLayout } from "@/components/doc-layout"
import { ExpandableImage } from "@/components/expandable-image"

export default function CentralizedConfigPage() {
  return (
    <DocLayout title="Centralized Configuration Overview" breadcrumbs={[{ label: "Centralized Configuration" }]}>
      <div className="space-y-8">
        {/* Introduction */}
        <section>
          <p className="text-lg text-foreground/90 leading-relaxed">
            Wazuh provides a centralized configuration management system that allows administrators to manage agent
            configurations from the Wazuh manager. This enables consistent policy enforcement across all monitored
            endpoints.
          </p>
        </section>

        {/* Diagram Placeholder */}
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">Centralized Configuration Architecture</h2>
          <div className="bg-muted border-2 border-dashed border-border rounded-lg p-12 flex flex-col items-center justify-center min-h-[400px]">
            <div className="text-center space-y-3">
              <ExpandableImage
                          src="/central.png"
                          alt="Wazuh High Level Functional Diagram"
                          caption="Wazuh High Level Functional Diagram - Shows Agent, Server, and Indexer components"
                          className="my-6"
                        />
              <p className="text-sm font-medium text-muted-foreground">Centralized Configuration Diagram</p>
              <p className="text-xs text-muted-foreground">
                Architecture diagram showing centralized configuration flow
              </p>
            </div>
          </div>
        </section>

        {/* Key Features */}
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">Key Features</h2>
          <ul className="list-disc list-inside space-y-2 text-foreground/90 leading-relaxed ml-4">
            <li>Centralized management of agent configurations from the Wazuh manager</li>
            <li>Group-based configuration policies for different agent types</li>
            <li>Automatic configuration distribution to agents</li>
            <li>Version control and rollback capabilities</li>
            <li>Real-time configuration updates without agent restart</li>
          </ul>
        </section>

        {/* Note */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-900">
            <strong>Note:</strong> Replace the placeholder diagram area above with your actual centralized configuration
            architecture diagram for complete documentation.
          </p>
        </div>
      </div>
    </DocLayout>
  )
}
