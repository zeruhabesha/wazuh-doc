import { DocLayout } from "@/components/doc-layout"
import { ExpandableImage } from "@/components/expandable-image"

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
          <ExpandableImage
            src="/placeholder.svg?height=400&width=1000"
            alt="Wazuh-Remoted Received Metrics"
            caption="Metrics chart showing messages received by wazuh-remoted daemon - Click to expand"
          />
        </section>

        {/* Wazuh-Remoted Send */}
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">Wazuh-Remoted Send</h2>
          <ExpandableImage
            src="/placeholder.svg?height=400&width=1000"
            alt="Wazuh-Remoted Send Metrics"
            caption="Metrics chart showing messages sent by wazuh-remoted daemon - Click to expand"
          />
        </section>

        {/* Wazuh-Analysisd Received */}
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">Wazuh-Analysisd Received</h2>
          <ExpandableImage
            src="/placeholder.svg?height=400&width=1000"
            alt="Wazuh-Analysisd Received Metrics"
            caption="Metrics chart showing events received by wazuh-analysisd daemon - Click to expand"
          />
        </section>

        {/* Wazuh-Analysisd Localfile */}
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">Wazuh-Analysisd Localfile</h2>
          <ExpandableImage
            src="/placeholder.svg?height=400&width=1000"
            alt="Wazuh-Analysisd Localfile Metrics"
            caption="Metrics chart showing local file processing by wazuh-analysisd - Click to expand"
          />
        </section>

        {/* Wazuh-Analysisd Send */}
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">Wazuh-Analysisd Send</h2>
          <ExpandableImage
            src="/placeholder.svg?height=400&width=1000"
            alt="Wazuh-Analysisd Send Metrics"
            caption="Metrics chart showing alerts sent by wazuh-analysisd daemon - Click to expand"
          />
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
