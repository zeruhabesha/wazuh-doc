import { DocLayout } from "@/components/doc-layout"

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
          <div className="bg-muted border-2 border-dashed border-border rounded-lg p-12 flex flex-col items-center justify-center min-h-[400px]">
            <div className="text-center space-y-3">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4"
                  />
                </svg>
              </div>
              <p className="text-sm font-medium text-muted-foreground">FIM Database ER-Diagram</p>
              <p className="text-xs text-muted-foreground">
                Entity-Relationship diagram showing FIM database structure
              </p>
            </div>
          </div>
        </section>

        {/* Sequence Diagram for Database Synchronization */}
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">
            Database Synchronization Between Manager and Agent
          </h2>
          <div className="bg-muted border-2 border-dashed border-border rounded-lg p-12 flex flex-col items-center justify-center min-h-[500px]">
            <div className="text-center space-y-3">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
                  />
                </svg>
              </div>
              <p className="text-sm font-medium text-muted-foreground">Database Synchronization Sequence Diagram</p>
              <p className="text-xs text-muted-foreground">
                Flow diagram showing synchronization process between Wazuh manager and agent
              </p>
            </div>
          </div>
        </section>

        {/* FIM Sequence Diagram */}
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">FIM Sequence Diagram</h2>
          <div className="bg-muted border-2 border-dashed border-border rounded-lg p-12 flex flex-col items-center justify-center min-h-[500px]">
            <div className="text-center space-y-3">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                  />
                </svg>
              </div>
              <p className="text-sm font-medium text-muted-foreground">FIM Process Sequence Diagram</p>
              <p className="text-xs text-muted-foreground">
                Complete sequence diagram of File Integrity Monitoring operations
              </p>
            </div>
          </div>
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
