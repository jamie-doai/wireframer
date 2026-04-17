import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ReportLayout } from '../components/ReportLayout'
import data from '../data/property-valuation.json'

export default function ReportOverviewPage() {
  const [activeTab, setActiveTab] = useState<'sections' | 'todos' | 'documents'>('sections')
  const [selectedSectionKey, setSelectedSectionKey] = useState<string | null>(null)
  const [sectionTab, setSectionTab] = useState<'todo' | 'evidence'>('todo')

  // Aggregate all check-on-site items grouped by section
  const allTodoItems = data.reportSections.flatMap((section) =>
    (section.checkOnSite || []).map((item) => ({
      sectionKey: section.sectionKey,
      sectionLabel: section.sectionLabel,
      item,
    }))
  )

  // Group by section
  const groupedTodos = allTodoItems.reduce((acc, todo) => {
    if (!acc[todo.sectionLabel]) acc[todo.sectionLabel] = []
    acc[todo.sectionLabel].push(todo.item)
    return acc
  }, {} as Record<string, string[]>)

  // Group documents by folder
  const groupedDocs = data.documents.reduce((acc, doc) => {
    if (!acc[doc.folderName]) acc[doc.folderName] = []
    acc[doc.folderName].push(doc)
    return acc
  }, {} as Record<string, typeof data.documents>)

  const folderOrder = ['Deletions', 'Legal', 'Evidence', 'Photos']
  const orderedFolders = folderOrder.filter((f) => groupedDocs[f])

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <span className="rounded border border-gray-900 bg-gray-900 px-2 py-1 text-xs text-white">Completed</span>
      case 'partial':
        return <span className="rounded border border-gray-400 bg-gray-100 px-2 py-1 text-xs text-gray-900">Partial</span>
      case 'empty':
        return <span className="rounded border border-gray-400 bg-white px-2 py-1 text-xs text-gray-700">Empty</span>
      default:
        return <span className="rounded border border-gray-400 bg-white px-2 py-1 text-xs text-gray-700">{status}</span>
    }
  }

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`
    if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`
    return `${Math.round(bytes / (1024 * 1024))} MB`
  }

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-NZ')
  }

  const getDocTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      previous_report: 'Report',
      legal: 'Legal',
      lease: 'Lease',
      compliance: 'Compliance',
      gis: 'GIS',
      photo: 'Photo',
    }
    return labels[type] || type
  }

  // Report Header Component
  const reportHeader = (
    <div className="px-6 py-4">
      {/* Title Row */}
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Commercial Property Report</h1>
          <p className="text-sm text-gray-700">{data.propertyInfo.address}</p>
        </div>
        <Link
          to="/val/onsite"
          className="rounded border border-gray-900 bg-gray-900 px-6 py-2 font-medium text-white hover:bg-gray-800"
        >
          Ready for Site
        </Link>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-400">
        <div className="flex gap-6">
          <button
            onClick={() => setActiveTab('sections')}
            className={`border-b-2 px-4 py-2 text-sm font-medium ${
              activeTab === 'sections'
                ? 'border-gray-800 text-gray-900'
                : 'border-transparent text-gray-700 hover:text-gray-900'
            }`}
          >
            Report Sections
          </button>
          <button
            onClick={() => setActiveTab('todos')}
            className={`border-b-2 px-4 py-2 text-sm font-medium ${
              activeTab === 'todos'
                ? 'border-gray-800 text-gray-900'
                : 'border-transparent text-gray-700 hover:text-gray-900'
            }`}
          >
            To Do Onsite ({allTodoItems.length})
          </button>
          <button
            onClick={() => setActiveTab('documents')}
            className={`border-b-2 px-4 py-2 text-sm font-medium ${
              activeTab === 'documents'
                ? 'border-gray-800 text-gray-900'
                : 'border-transparent text-gray-700 hover:text-gray-900'
            }`}
          >
            Document Analysis
          </button>
        </div>
      </div>
    </div>
  )

  // Sidebar Component
  const sidebar = (
    <div className="p-4">
      <p className="mb-3 text-xs font-semibold uppercase text-gray-700">Report Sections</p>
      <div className="space-y-1">
        {data.reportSections.map((section) => (
          <button
            key={section.sectionKey}
            onClick={() => {
              setSelectedSectionKey(section.sectionKey)
              setActiveTab('sections')
            }}
            className={`block w-full rounded px-3 py-2 text-left text-sm ${
              selectedSectionKey === section.sectionKey
                ? 'bg-gray-900 text-white'
                : 'text-gray-800 hover:bg-gray-100'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="truncate">{section.sectionLabel}</span>
              {section.status === 'completed' && <span className="text-xs opacity-70">✓</span>}
            </div>
          </button>
        ))}
      </div>
    </div>
  )

  // Get evidence items for selected section
  const selectedSection = selectedSectionKey
    ? data.reportSections.find((s) => s.sectionKey === selectedSectionKey)
    : null
  const sectionEvidence = selectedSectionKey
    ? data.evidenceItems.filter((e) => e.sectionKey === selectedSectionKey)
    : []

  // Report Sections Tab Content
  const sectionsContent = selectedSection ? (
    // Section Detail View
    <div className="space-y-6">
      {/* Section Header */}
      <div className="border-b border-gray-400 pb-4">
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-bold text-gray-900">{selectedSection.sectionLabel}</h2>
          {getStatusBadge(selectedSection.status)}
        </div>
        <p className="mt-1 text-sm text-gray-700">
          {selectedSection.fields.length} fields
          {selectedSection.aiOverview && ' • AI overview available'}
        </p>
      </div>

      {/* AI Overview */}
      {selectedSection.aiOverview && (
        <div className="rounded border border-gray-400 bg-gray-100 p-4">
          <p className="text-xs font-medium text-gray-700 uppercase">AI Overview</p>
          <p className="mt-1 text-sm text-gray-800">{selectedSection.aiOverview}</p>
        </div>
      )}

      {/* Sub-tabs: To Do | Evidence */}
      <div className="border-b border-gray-400">
        <div className="flex gap-6">
          <button
            onClick={() => setSectionTab('todo')}
            className={`border-b-2 px-4 py-2 text-sm font-medium ${
              sectionTab === 'todo'
                ? 'border-gray-800 text-gray-900'
                : 'border-transparent text-gray-700 hover:text-gray-900'
            }`}
          >
            To Do
          </button>
          <button
            onClick={() => setSectionTab('evidence')}
            className={`border-b-2 px-4 py-2 text-sm font-medium ${
              sectionTab === 'evidence'
                ? 'border-gray-800 text-gray-900'
                : 'border-transparent text-gray-700 hover:text-gray-900'
            }`}
          >
            Evidence ({sectionEvidence.length})
          </button>
        </div>
      </div>

      {/* To Do Tab Content */}
      {sectionTab === 'todo' && (
        <div className="space-y-6">
          {/* Check on Site Items */}
          {selectedSection.checkOnSite && selectedSection.checkOnSite.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-semibold text-gray-900">Check on Site</h3>
              <div className="space-y-2">
                {selectedSection.checkOnSite.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 rounded border border-gray-200 bg-white p-3"
                  >
                    <input type="checkbox" className="mt-0.5 h-4 w-4 border-gray-400" />
                    <span className="text-sm text-gray-800">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Data Fields */}
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900">Data Fields</h3>
            <div className="space-y-4">
              {selectedSection.fields.map((field) => {
                const getStringValue = (val: unknown): string => {
                  if (val === null || val === undefined) return ''
                  if (typeof val === 'boolean') return ''
                  return String(val)
                }

                return (
                  <div key={field.key} className="space-y-1">
                    <label className="block text-sm font-medium text-gray-900">
                      {field.label}
                      {field.required && <span className="text-gray-900">*</span>}
                    </label>
                    <input
                      type={field.type === 'number' ? 'number' : 'text'}
                      defaultValue={getStringValue(field.value)}
                      placeholder={field.placeholder}
                      className="w-full border border-gray-400 bg-white px-3 py-2 text-sm text-gray-800 placeholder-gray-400"
                    />
                    <p className="text-xs text-gray-700">{field.helpText}</p>
                    {field.value && (
                      <span className="text-xs text-gray-700">AI extracted</span>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      )}

      {/* Evidence Tab Content */}
      {sectionTab === 'evidence' && (
        <div className="space-y-4">
          {sectionEvidence.length === 0 ? (
            <div className="rounded border border-gray-400 bg-gray-100 p-8 text-center">
              <p className="text-gray-700">No evidence items for this section</p>
            </div>
          ) : (
            sectionEvidence.map((evidence) => (
              <div key={evidence.id} className="rounded border border-gray-400 bg-white p-4">
                <p className="text-sm text-gray-900">{evidence.content}</p>
                <div className="mt-2 text-xs text-gray-700">
                  <p>
                    Source:{' '}
                    {evidence.sourceDocumentId
                      ? data.documents.find((d) => d.id === evidence.sourceDocumentId)?.fileName
                      : evidence.sourceReference}
                  </p>
                  {evidence.aiGenerated && (
                    <span className="mt-1 inline-block rounded bg-gray-100 px-2 py-1">
                      AI: {evidence.aiConfidence}
                    </span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  ) : (
    // Sections List View
    <div className="space-y-3">
      {data.reportSections.map((section) => (
        <button
          key={section.sectionKey}
          onClick={() => setSelectedSectionKey(section.sectionKey)}
          className="flex w-full items-center justify-between rounded border border-gray-400 bg-white p-4 text-left hover:bg-gray-50"
        >
          <div>
            <div className="flex items-center gap-3">
              <h3 className="font-medium text-gray-900">{section.sectionLabel}</h3>
              {getStatusBadge(section.status)}
            </div>
            <p className="mt-1 text-sm text-gray-700">
              {section.fields.length} fields
              {section.aiOverview && ' • AI overview available'}
            </p>
          </div>
          <svg className="h-5 w-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      ))}
    </div>
  )

  // To Do Onsite Tab Content
  const todosContent = (
    <div className="space-y-6">
      {Object.entries(groupedTodos).map(([sectionLabel, items]) => (
        <div key={sectionLabel} className="space-y-2">
          <h3 className="font-semibold text-gray-900">{sectionLabel}</h3>
          <div className="space-y-2">
            {items.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 rounded border border-gray-200 bg-white p-3"
              >
                <input type="checkbox" className="mt-0.5 h-4 w-4 border-gray-400" />
                <span className="text-sm text-gray-800">{item}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
      {allTodoItems.length === 0 && (
        <div className="rounded border border-gray-400 bg-gray-100 p-8 text-center">
          <p className="text-gray-700">No onsite items for this property</p>
        </div>
      )}
    </div>
  )

  // Document Analysis Tab Content
  const documentsContent = (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-700">
          {data.documents.length} documents analyzed. You can re-analyze if needed.
        </p>
        <Link
          to="/val/documents"
          className="rounded border border-gray-900 bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800"
        >
          Re-analyze Documents
        </Link>
      </div>

      {orderedFolders.map((folderName) => (
        <div key={folderName} className="space-y-3">
          <h3 className="font-semibold text-gray-900">{folderName}</h3>
          <div className="rounded border border-gray-400">
            <table className="w-full">
              <thead className="border-b border-gray-400 bg-gray-100">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-900">Document</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-900">Type</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-900">Size</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-900">Uploaded</th>
                </tr>
              </thead>
              <tbody>
                {groupedDocs[folderName].map((doc) => (
                  <tr key={doc.id} className="border-b border-gray-200 last:border-0 hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <p className="font-medium text-gray-900">{doc.fileName}</p>
                      {doc.metadata?.description && (
                        <p className="mt-1 text-xs text-gray-700">{doc.metadata.description}</p>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded px-2 py-1 text-xs ${
                          doc.documentType === 'previous_report'
                            ? 'border border-gray-900 bg-gray-900 text-white'
                            : 'border border-gray-400 bg-gray-100 text-gray-900'
                        }`}
                      >
                        {getDocTypeLabel(doc.documentType)}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700">{formatFileSize(doc.fileSize)}</td>
                    <td className="px-4 py-3 text-sm text-gray-700">{formatDate(doc.uploadDate)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  )

  return (
    <ReportLayout header={reportHeader} sidebar={activeTab === 'sections' ? sidebar : null}>
      <div className="space-y-6">
        {activeTab === 'sections' && sectionsContent}
        {activeTab === 'todos' && todosContent}
        {activeTab === 'documents' && documentsContent}
      </div>
    </ReportLayout>
  )
}
