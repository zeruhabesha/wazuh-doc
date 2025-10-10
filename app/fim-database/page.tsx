import { DocLayout } from "@/components/doc-layout"
import { ExpandableImage } from "@/components/expandable-image"

export default function FIMDatabasePage() {
  return (
    <DocLayout title="File Monitoring System Database Overview" breadcrumbs={[{ label: "FIM Database" }]}>
      <div className="space-y-8">
        {/* Introduction */}
        <section>
          <p className="text-lg text-foreground/90 leading-relaxed">
            The File Integrity Monitoring (FIM) database is a critical component of Wazuh that tracks file system
            changes across monitored endpoints. This section provides detailed diagrams of the database structure and
            synchronization processes.
          </p>
        </section>

        {/* ER Diagram */}
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">ER-Diagram</h2>
          <ExpandableImage
            src="/placeholder.svg?height=500&width=1000"
            alt="FIM Database ER-Diagram"
            caption="Entity-Relationship diagram showing FIM database structure - Click to expand"
          />
        </section>

        {/* Sequence Diagram for Database Synchronization */}
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">
            Database Synchronization Between Manager and Agent
          </h2>
          <ExpandableImage
            src="/placeholder.svg?height=600&width=1000"
            alt="Database Synchronization Sequence Diagram"
            caption="Flow diagram showing synchronization process between Wazuh manager and agent - Click to expand"
          />
        </section>

        {/* FIM Sequence Diagram */}
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">FIM Sequence Diagram</h2>
          <ExpandableImage
            src="/placeholder.svg?height=600&width=1000"
            alt="FIM Process Sequence Diagram"
            caption="Complete sequence diagram of File Integrity Monitoring operations - Click to expand"
          />
        </section>

        {/* Note */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-900">
            <strong>Note:</strong> Replace the placeholder diagram areas above with your actual FIM database diagrams
            and sequence diagrams for complete documentation.
          </p>
        </div>
      </div>
    </DocLayout>
  )
}
