import { DocLayout } from "@/components/doc-layout"

export default function MetricsPage() {
  return (
    <DocLayout title="Wazuh Metrics Overview" breadcrumbs={[{ label: "Metrics" }]}>
      <div className="space-y-8">
        {/* Introduction */}
        <section>
          <p className="text-lg text-foreground/90 leading-relaxed">
            Wazuh provides comprehensive metrics for monitoring the performance and health of its components. This
            section covers key metrics for the remoted and analysisd daemons.
          </p>
        </section>

        {/* Wazuh-Remoted Received */}
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">Wazuh-Remoted Received</h2>
          <div className="bg-muted border-2 border-dashed border-border rounded-lg p-12 flex flex-col items-center justify-center min-h-[350px]">
            <div className="text-center space-y-3">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
              </div>
              <p className="text-sm font-medium text-muted-foreground">Wazuh-Remoted Received Metrics</p>
              <p className="text-xs text-muted-foreground">
                Metrics chart showing messages received by wazuh-remoted daemon
              </p>
            </div>
          </div>
        </section>

        {/* Wazuh-Remoted Send */}
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">Wazuh-Remoted Send</h2>
          <div className="bg-muted border-2 border-dashed border-border rounded-lg p-12 flex flex-col items-center justify-center min-h-[350px]">
            <div className="text-center space-y-3">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
              </div>
              <p className="text-sm font-medium text-muted-foreground">Wazuh-Remoted Send Metrics</p>
              <p className="text-xs text-muted-foreground">
                Metrics chart showing messages sent by wazuh-remoted daemon
              </p>
            </div>
          </div>
        </section>

        {/* Wazuh-Analysisd Received */}
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">Wazuh-Analysisd Received</h2>
          <div className="bg-muted border-2 border-dashed border-border rounded-lg p-12 flex flex-col items-center justify-center min-h-[350px]">
            <div className="text-center space-y-3">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <p className="text-sm font-medium text-muted-foreground">Wazuh-Analysisd Received Metrics</p>
              <p className="text-xs text-muted-foreground">
                Metrics chart showing events received by wazuh-analysisd daemon
              </p>
            </div>
          </div>
        </section>

        {/* Wazuh-Analysisd Localfile */}
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">Wazuh-Analysisd Localfile</h2>
          <div className="bg-muted border-2 border-dashed border-border rounded-lg p-12 flex flex-col items-center justify-center min-h-[350px]">
            <div className="text-center space-y-3">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"
                  />
                </svg>
              </div>
              <p className="text-sm font-medium text-muted-foreground">Wazuh-Analysisd Localfile Metrics</p>
              <p className="text-xs text-muted-foreground">
                Metrics chart showing local file processing by wazuh-analysisd
              </p>
            </div>
          </div>
        </section>

        {/* Wazuh-Analysisd Send */}
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">Wazuh-Analysisd Send</h2>
          <div className="bg-muted border-2 border-dashed border-border rounded-lg p-12 flex flex-col items-center justify-center min-h-[350px]">
            <div className="text-center space-y-3">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                  />
                </svg>
              </div>
              <p className="text-sm font-medium text-muted-foreground">Wazuh-Analysisd Send Metrics</p>
              <p className="text-xs text-muted-foreground">
                Metrics chart showing alerts sent by wazuh-analysisd daemon
              </p>
            </div>
          </div>
        </section>

        {/* Note */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-900">
            <strong>Note:</strong> Replace the placeholder chart areas above with your actual metrics graphs and
            visualizations for complete documentation.
          </p>
        </div>
      </div>
    </DocLayout>
  )
}
