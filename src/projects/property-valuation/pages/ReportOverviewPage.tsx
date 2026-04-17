import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ReportLayout } from '../components/ReportLayout'
import data from '../data/property-valuation.json'

export default function ReportOverviewPage() {
  const [activeTab, setActiveTab] = useState<'sections' | 'todos' | 'documents'>('sections')
  const [selectedSectionKey, setSelectedSectionKey] = useState<string | null>(null)
  const [sectionTab, setSectionTab] = useState<'todo' | 'evidence'>('todo')
  const [expandedDocs, setExpandedDocs] = useState<string[]>([])
  const [selectedDocs, setSelectedDocs] = useState<string[]>([])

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

  const folderOrder = ["Deletions", "Legal", "Evidence"]
  const orderedFolders = folderOrder.filter((f) => groupedDocs[f])

  const toggleDocExpanded = (docId: string) => {
    setExpandedDocs((prev) =>
      prev.includes(docId) ? prev.filter((id) => id !== docId) : [...prev, docId]
    )
  }

  const toggleDocSelected = (docId: string) => {
    setSelectedDocs((prev) =>
      prev.includes(docId) ? prev.filter((id) => id !== docId) : [...prev, docId]
    )
  }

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

  // Helper: Get evidence items for a document
  const getDocumentEvidence = (docId: string) => {
    return data.evidenceItems.filter((e) => e.sourceDocumentId === docId)
  }

  // Helper: Map sectionKey to display name
  const getCategoryLabel = (sectionKey: string) => {
    const section = data.reportSections.find((s) => s.sectionKey === sectionKey)
    return section?.sectionLabel || sectionKey
  }

  // Helper: Get status badge for evidence based on aiConfidence
  const getEvidenceStatusBadge = (aiConfidence?: string | null) => {
    switch (aiConfidence) {
      case 'high':
        return { text: 'Verified', colorClass: 'border-l-green-500', badgeClass: 'bg-gray-900 text-white' }
      case 'medium':
        return { text: 'Partial', colorClass: 'border-l-orange-400', badgeClass: 'bg-gray-100 text-gray-900' }
      default:
        return { text: 'Pending', colorClass: 'border-l-gray-300', badgeClass: 'bg-white text-gray-700' }
    }
  }

  // Report Header Component
  const reportHeader = (
    <div className="px-6 py-4">
      {/* Title Row */}
      <div className="mb-4 flex items-center justify-between">
        <div>
          <div className="flex items-baseline gap-3">
            <h1 className="text-2xl font-bold text-gray-900">Research</h1>
            <span className="text-2xl font-bold text-gray-900">•</span>
            <h2 className="text-2xl font-bold text-gray-900">{data.propertyInfo.address}</h2>
          </div>
          <p className="mt-1 text-sm text-gray-700">{data.propertyInfo.propertyType}</p>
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

  // Document Analysis Tab Content - Card-based layout
  const documentsContent = (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-700">
          {data.documents.filter(d => d.documentType !== 'photo').length} documents analyzed. Select documents to include in report.
        </p>
        <Link
          to="/val/loading"
          className="rounded border border-gray-900 bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800"
        >
          Re-analyse All
        </Link>
      </div>

      {orderedFolders.map((folderName) => (
        <div key={folderName} className="space-y-4">
          <h3 className="font-semibold text-gray-900">{folderName}</h3>
          <div className="space-y-4">
            {groupedDocs[folderName]
              .filter((doc) => doc.documentType !== 'photo')
              .map((doc) => {
                const isExpanded = expandedDocs.includes(doc.id)
                const isSelected = selectedDocs.includes(doc.id)
                const docEvidence = getDocumentEvidence(doc.id)
                const verifiedCount = docEvidence.filter((e) => e.aiConfidence === 'high').length
                const partialCount = docEvidence.filter((e) => e.aiConfidence === 'medium').length

                return (
                  <div key={doc.id} className="rounded border border-gray-400 bg-white">
                    {/* Document Header Card */}
                    <div className="p-4">
                      <div className="flex items-start gap-3">
                        {/* Selection Checkbox */}
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleDocSelected(doc.id)}
                          className="mt-1 h-4 w-4 border-gray-400"
                        />

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-3 flex-wrap">
                            {/* Document Name */}
                            <h4 className="font-medium text-gray-900">{doc.fileName}</h4>

                            {/* Document Type Badge */}
                            <span
                              className={`rounded px-2 py-1 text-xs ${
                                doc.documentType === 'previous_report'
                                  ? 'border border-gray-900 bg-gray-900 text-white'
                                  : 'border border-gray-400 bg-gray-100 text-gray-900'
                              }`}
                            >
                              {getDocTypeLabel(doc.documentType)}
                            </span>
                          </div>

                          {/* Stats */}
                          <p className="mt-1 text-xs text-gray-700">
                            {docEvidence.length} claims, {verifiedCount} verified, {partialCount} partial
                          </p>

                          {/* Metadata */}
                          <p className="mt-1 text-xs text-gray-500">
                            {formatFileSize(doc.fileSize)} • {formatDate(doc.uploadDate)}
                            {doc.metadata?.description && ` • ${doc.metadata.description}`}
                          </p>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex items-center gap-2">
                          <Link
                            to="/val/loading"
                            className="rounded border border-gray-400 px-3 py-1 text-xs font-medium text-gray-700 hover:bg-gray-100"
                          >
                            Re-analyse
                          </Link>
                          <button
                            onClick={() => toggleDocExpanded(doc.id)}
                            className="rounded border border-gray-400 px-3 py-1 text-xs font-medium text-gray-700 hover:bg-gray-100"
                          >
                            {isExpanded ? 'Collapse' : 'Expand'}
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Expanded Evidence Cards */}
                    {isExpanded && docEvidence.length > 0 && (
                      <div className="border-t border-gray-200 bg-gray-50 p-4">
                        <p className="mb-3 text-xs font-medium text-gray-700 uppercase">
                          Extracted Facts ({docEvidence.length})
                        </p>
                        <div className="space-y-3">
                          {docEvidence.map((evidence) => {
                            const status = getEvidenceStatusBadge(evidence.aiConfidence)
                            return (
                              <div
                                key={evidence.id}
                                className={`rounded border border-gray-300 bg-white p-3 border-l-4 ${status.colorClass}`}
                              >
                                <div className="flex items-start justify-between gap-3">
                                  <div className="flex-1">
                                    {/* Category and Status */}
                                    <div className="flex items-center gap-2 mb-2">
                                      <span className="rounded bg-gray-100 px-2 py-0.5 text-xs text-gray-700">
                                        {getCategoryLabel(evidence.sectionKey)}
                                      </span>
                                      <span className={`rounded px-2 py-0.5 text-xs ${status.badgeClass}`}>
                                        {status.text}
                                      </span>
                                    </div>

                                    {/* Fact Content */}
                                    <p className="text-sm text-gray-800">{evidence.content}</p>

                                    {/* Source Reference */}
                                    <p className="mt-2 text-xs text-gray-500">
                                      Source: {evidence.sourceReference || 'AI extracted'}
                                    </p>
                                  </div>

                                  {/* Action Buttons */}
                                  <div className="flex items-center gap-1">
                                    <button
                                      className="rounded p-1 text-gray-500 hover:bg-gray-100 hover:text-gray-700"
                                      title="Edit"
                                    >
                                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                      </svg>
                                    </button>
                                    <button
                                      className="rounded p-1 text-gray-500 hover:bg-gray-100 hover:text-gray-700"
                                      title="Flag"
                                    >
                                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 21v-8a2 2 0 012-2h14a2 2 0 012 2v8M3 21h18M5 21v-8a2 2 0 012-2h14a2 2 0 012 2v8" />
                                      </svg>
                                    </button>
                                    <button
                                      className="rounded p-1 text-gray-500 hover:bg-gray-100 hover:text-green-600"
                                      title="Verify"
                                    >
                                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                      </svg>
                                    </button>
                                  </div>
                                </div>
                              </div>
                            )
                          })}
                        </div>
                      </div>
                    )}

                    {/* Expanded but no evidence */}
                    {isExpanded && docEvidence.length === 0 && (
                      <div className="border-t border-gray-200 bg-gray-50 p-4">
                        <p className="text-sm text-gray-500">No extracted facts for this document</p>
                      </div>
                    )}
                  </div>
                )
              })}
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
