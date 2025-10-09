import { DocLayout } from "@/components/doc-layout"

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
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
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
