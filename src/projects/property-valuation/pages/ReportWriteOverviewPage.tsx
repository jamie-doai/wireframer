import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ReportLayout } from '../components/ReportLayout'
import data from '../data/property-valuation.json'

const ONSITE_COMPLETED_STORAGE_KEY = 'property-valuation-onsite-completed-items'

function readOnsiteCompletedItemsFromStorage(): Record<string, number[]> {
  try {
    const raw = sessionStorage.getItem(ONSITE_COMPLETED_STORAGE_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw) as unknown
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as Record<string, number[]>
    }
  } catch {
    /* ignore invalid JSON */
  }
  return {}
}

export default function ReportWriteOverviewPage() {
  const [selectedSectionKey, setSelectedSectionKey] = useState<string | null>(null)
  const [sectionTab, setSectionTab] = useState<'report' | 'structure' | 'evidence'>('report')
  const [mainTab, setMainTab] = useState<'sections' | 'todos' | 'documents'>('sections')
  const [reportText, setReportText] = useState<Record<string, string>>({})
  const [onsiteCompletedItems] = useState<Record<string, number[]>>(() =>
    readOnsiteCompletedItemsFromStorage(),
  )
  // Note: onsiteCompletedItems is read-only for now; setter reserved for future onsite sync / edits
  const [expandedDocs, setExpandedDocs] = useState<string[]>([])

  // Aggregate stats
  const completedSections = data.reportSections.filter((s) => s.generatedReportText).length

  // Get selected section data
  const selectedSection = selectedSectionKey
    ? data.reportSections.find((s) => s.sectionKey === selectedSectionKey)
    : null
  const sectionEvidence = selectedSectionKey
    ? data.evidenceItems.filter((e) => e.sectionKey === selectedSectionKey)
    : []

  // Get current section index for navigation
  const currentSectionIndex = selectedSectionKey
    ? data.reportSections.findIndex((s) => s.sectionKey === selectedSectionKey)
    : -1
  const prevSection = currentSectionIndex > 0 ? data.reportSections[currentSectionIndex - 1] : null
  const nextSection = currentSectionIndex < data.reportSections.length - 1 ? data.reportSections[currentSectionIndex + 1] : null

  // Aggregate all check-on-site items for To Do tab
  const allTodoItems = data.reportSections.flatMap((section) =>
    (section.checkOnSite || []).map((item) => ({
      sectionKey: section.sectionKey,
      sectionLabel: section.sectionLabel,
      item,
    }))
  )

  // Report Header Component
  const reportHeader = (
    <div className="px-6 py-4">
      {/* Title Row */}
      <div className="mb-4 flex items-center justify-between">
        <div>
          <div className="flex items-baseline gap-3">
            <h1 className="text-2xl font-bold text-gray-900">Report Writing</h1>
            <span className="text-2xl font-bold text-gray-900">•</span>
            <h2 className="text-2xl font-bold text-gray-900">{data.propertyInfo.address}</h2>
          </div>
          <p className="mt-1 text-sm text-gray-700">
            {data.propertyInfo.propertyType} • {completedSections} of {data.reportSections.length} sections written
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="rounded border border-gray-400 bg-white px-4 py-2 text-sm font-medium text-gray-900 hover:bg-gray-100">
            Save Draft
          </button>
          <Link
            to="/val/submit"
            className="rounded border border-gray-900 bg-gray-900 px-6 py-2 font-medium text-white hover:bg-gray-800"
          >
            Submit Report
          </Link>
        </div>
      </div>

      {/* Main Site Tabs */}
      <div className="border-b border-gray-400">
        <div className="flex gap-6">
          <button
            onClick={() => setMainTab('sections')}
            className={`border-b-2 px-4 py-2 text-sm font-medium ${
              mainTab === 'sections'
                ? 'border-gray-800 text-gray-900'
                : 'border-transparent text-gray-700 hover:text-gray-900'
            }`}
          >
            Report Sections
          </button>
          <button
            onClick={() => setMainTab('todos')}
            className={`border-b-2 px-4 py-2 text-sm font-medium ${
              mainTab === 'todos'
                ? 'border-gray-800 text-gray-900'
                : 'border-transparent text-gray-700 hover:text-gray-900'
            }`}
          >
            To Do Onsite ({allTodoItems.length})
          </button>
          <button
            onClick={() => setMainTab('documents')}
            className={`border-b-2 px-4 py-2 text-sm font-medium ${
              mainTab === 'documents'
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

  // Sidebar Component - only show on Report Sections tab
  const sidebar = mainTab === 'sections' ? (
    <div className="p-4">
      <p className="mb-3 text-xs font-semibold uppercase text-gray-700">Report Sections</p>
      <div className="space-y-1">
        {data.reportSections.map((section) => (
          <button
            key={section.sectionKey}
            onClick={() => {
              setSelectedSectionKey(section.sectionKey)
              setSectionTab('report')
            }}
            className={`block w-full rounded px-3 py-2 text-left text-sm ${
              selectedSectionKey === section.sectionKey
                ? 'bg-gray-900 text-white'
                : 'text-gray-800 hover:bg-gray-100'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="truncate">{section.sectionLabel}</span>
              {section.generatedReportText && <span className="text-xs opacity-70">✓</span>}
            </div>
          </button>
        ))}
      </div>
    </div>
  ) : null

  const getStringValue = (val: unknown): string => {
    if (val === null || val === undefined) return ''
    if (typeof val === 'boolean') return ''
    return String(val)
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

  // Section Detail Content
  const sectionDetailContent = selectedSection ? (
    <div className="space-y-6">
      {/* Subsection Header with section name and actions */}
      <div className="flex items-center justify-between border-b border-gray-400 pb-4">
        <h2 className="text-xl font-bold text-gray-900">{selectedSection.sectionLabel}</h2>
        <button className="rounded border border-gray-900 bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800">
          Mark as Complete
        </button>
      </div>

      {/* Section Sub-tabs: Report | Structure | Evidence */}
      <div className="border-b border-gray-400">
        <div className="flex gap-6">
          <button
            onClick={() => setSectionTab('report')}
            className={`border-b-2 px-4 py-2 text-sm font-medium ${
              sectionTab === 'report'
                ? 'border-gray-800 text-gray-900'
                : 'border-transparent text-gray-700 hover:text-gray-900'
            }`}
          >
            Report
          </button>
          <button
            onClick={() => setSectionTab('structure')}
            className={`border-b-2 px-4 py-2 text-sm font-medium ${
              sectionTab === 'structure'
                ? 'border-gray-800 text-gray-900'
                : 'border-transparent text-gray-700 hover:text-gray-900'
            }`}
          >
            Structure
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

      {/* Tab Content */}
      <div className="space-y-6">
        {sectionTab === 'report' && (
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-gray-900">Generated Report Text</h3>
                <span className="text-xs text-gray-700">AI-generated, editable below</span>
              </div>
              <div className="rounded border border-gray-200 bg-gray-50 p-4">
                <p className="text-sm leading-relaxed text-gray-800">
                  {selectedSection.generatedReportText || 'No report text generated yet.'}
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="font-semibold text-gray-900">Edit Report Text</h3>
              <textarea
                value={reportText[selectedSectionKey || ''] || selectedSection.generatedReportText || ''}
                onChange={(e) =>
                  setReportText((prev) => ({ ...prev, [selectedSectionKey || '']: e.target.value }))
                }
                placeholder="Write or refine the report text for this section..."
                rows={12}
                className="w-full rounded border border-gray-400 bg-white px-4 py-3 text-sm leading-relaxed text-gray-800 placeholder-gray-400"
              />
              <p className="text-xs text-gray-700">
                Edit the AI-generated text above to refine the report. Changes are saved automatically.
              </p>
            </div>
          </div>
        )}

        {sectionTab === 'structure' && (
          <div className="space-y-6">
            {/* AI Overview */}
            {selectedSection.aiOverview && (
              <div className="rounded border border-gray-400 bg-gray-100 p-4">
                <p className="text-xs font-medium text-gray-700 uppercase">AI Overview</p>
                <p className="mt-1 text-sm text-gray-800">{selectedSection.aiOverview}</p>
              </div>
            )}

            {/* Check on Site Items - completion status from onsite */}
            {selectedSection.checkOnSite && selectedSection.checkOnSite.length > 0 && (
              <div className="space-y-3">
                <h3 className="font-medium text-gray-900">Items Checked Onsite</h3>
                <div className="space-y-2">
                  {selectedSection.checkOnSite.map((item, idx) => {
                    const wasChecked = (onsiteCompletedItems[selectedSection.sectionKey] || []).includes(idx)
                    return (
                      <div
                        key={idx}
                        className={`flex items-center gap-3 rounded border p-3 ${
                          wasChecked ? 'border-gray-400 bg-gray-50' : 'border-gray-200 bg-white'
                        }`}
                      >
                        <input type="checkbox" checked={wasChecked} readOnly className="h-4 w-4 border-gray-400" />
                        <span className={`text-sm ${wasChecked ? 'text-gray-700' : 'text-gray-800'}`}>{item}</span>
                        {wasChecked && (
                          <span className="ml-auto text-xs text-gray-700">✓ Checked on site</span>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Data Fields - Editable */}
            <div className="space-y-4">
              <h3 className="font-medium text-gray-900">Data Fields</h3>
              <div className="space-y-4">
                {selectedSection.fields.map((field) => (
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
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {sectionTab === 'evidence' && (
          <div className="space-y-4">
            <div className="space-y-2">
              <h3 className="font-semibold text-gray-900">Evidence Items</h3>
              <p className="text-sm text-gray-700">Review and edit evidence notes below.</p>
            </div>

            {sectionEvidence.length === 0 ? (
              <div className="rounded border border-gray-400 bg-gray-100 p-8 text-center">
                <p className="text-gray-700">No evidence items for this section</p>
              </div>
            ) : (
              sectionEvidence.map((evidence) => (
                <div key={evidence.id} className="rounded border border-gray-400 bg-white p-4">
                  <p className="text-sm text-gray-900">{evidence.content}</p>

                  <div className="mt-3 space-y-1 text-xs text-gray-700">
                    <p>
                      <span className="font-medium">Source:</span>{' '}
                      {evidence.sourceDocumentId
                        ? data.documents.find((d) => d.id === evidence.sourceDocumentId)?.fileName
                        : evidence.sourceReference}
                    </p>
                    {evidence.sourceExtract && (
                      <p className="italic">&ldquo;{evidence.sourceExtract}&rdquo;</p>
                    )}
                  </div>

                  <div className="mt-3 flex items-center gap-2">
                    {evidence.aiGenerated && (
                      <span className="rounded bg-gray-100 px-2 py-1 text-xs text-gray-700">
                        AI: {evidence.aiConfidence}
                      </span>
                    )}
                    {evidence.valuerReviewed && (
                      <span className="rounded border border-gray-400 px-2 py-1 text-xs text-gray-700">
                        ✓ Reviewed
                      </span>
                    )}
                    {evidence.valuerEdited && (
                      <span className="rounded border border-gray-400 px-2 py-1 text-xs text-gray-700">
                        ✎ Edited
                      </span>
                    )}
                  </div>

                  <div className="mt-4 space-y-2">
                    <label className="text-xs font-medium text-gray-900">Valuer Notes</label>
                    <textarea
                      defaultValue={evidence.valuerEditNotes || ''}
                      placeholder="Add notes about this evidence item..."
                      rows={2}
                      className="w-full rounded border border-gray-400 bg-white px-3 py-2 text-sm text-gray-800 placeholder-gray-400"
                    />
                  </div>

                  <div className="mt-3 flex gap-2">
                    <button className="rounded border border-gray-400 px-3 py-1 text-xs text-gray-700 hover:bg-gray-100">
                      Remove
                    </button>
                    <button className="rounded border border-gray-400 px-3 py-1 text-xs text-gray-700 hover:bg-gray-100">
                      Flag for Review
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* Navigation - Back/Forward buttons only */}
      <div className="mt-8 flex items-center justify-between border-t border-gray-400 pt-6">
        <div>
          {prevSection && (
            <button
              onClick={() => {
                setSelectedSectionKey(prevSection.sectionKey)
                setSectionTab('report')
              }}
              className="flex items-center gap-2 rounded border border-gray-400 bg-white px-4 py-2 text-sm font-medium text-gray-900 hover:bg-gray-100"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              ← {prevSection.sectionLabel}
            </button>
          )}
        </div>

        <div>
          {nextSection && (
            <button
              onClick={() => {
                setSelectedSectionKey(nextSection.sectionKey)
                setSectionTab('report')
              }}
              className="flex items-center gap-2 rounded border border-gray-900 bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800"
            >
              {nextSection.sectionLabel} →
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  ) : null

  // Sections List Content
  const sectionsListContent = (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-3 gap-4">
        <div className="rounded border border-gray-400 bg-white p-4">
          <p className="text-xs text-gray-700 uppercase">Sections</p>
          <p className="text-2xl font-bold text-gray-900">{data.reportSections.length}</p>
        </div>
        <div className="rounded border border-gray-400 bg-white p-4">
          <p className="text-xs text-gray-700 uppercase">Written</p>
          <p className="text-2xl font-bold text-gray-900">{completedSections}</p>
        </div>
        <div className="rounded border border-gray-400 bg-white p-4">
          <p className="text-xs text-gray-700 uppercase">Evidence Items</p>
          <p className="text-2xl font-bold text-gray-900">{data.evidenceItems.length}</p>
        </div>
      </div>

      {/* Sections List */}
      <div className="space-y-3">
        <h3 className="font-semibold text-gray-900">All Sections</h3>
        {data.reportSections.map((section) => (
          <button
            key={section.sectionKey}
            onClick={() => {
              setSelectedSectionKey(section.sectionKey)
              setSectionTab('report')
            }}
            className="flex w-full items-center justify-between rounded border border-gray-400 bg-white p-4 text-left hover:bg-gray-50"
          >
            <div>
              <div className="flex items-center gap-3">
                <h4 className="font-medium text-gray-900">{section.sectionLabel}</h4>
                {section.generatedReportText && (
                  <span className="rounded border border-gray-900 bg-gray-900 px-2 py-1 text-xs text-white">
                    Written
                  </span>
                )}
              </div>
              <p className="mt-1 text-sm text-gray-700">
                {section.fields.length} fields • {sectionEvidence.filter((e) => e.sectionKey === section.sectionKey).length} evidence items
              </p>
            </div>
            <svg className="h-5 w-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        ))}
      </div>
    </div>
  )

  // To Do Tab Content
  const todosContent = (
    <div className="space-y-6">
      {allTodoItems.map((todo, idx) => (
        <div key={idx} className="flex items-start gap-3 rounded border border-gray-200 bg-white p-3">
          <input type="checkbox" className="mt-0.5 h-4 w-4 border-gray-400" />
          <div>
            <p className="text-sm text-gray-800">{todo.item}</p>
            <p className="text-xs text-gray-700">{todo.sectionLabel}</p>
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
          {data.documents.filter((d) => d.documentType !== 'photo').length} documents analyzed.
        </p>
        <Link
          to="/val/documents"
          className="rounded border border-gray-900 bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800"
        >
          Re-analyze Documents
        </Link>
      </div>

      <div className="space-y-4">
        {data.documents
          .filter((d) => d.documentType !== 'photo')
          .map((doc) => {
            const isExpanded = expandedDocs.includes(doc.id)
            const docEvidence = getDocumentEvidence(doc.id)
            const verifiedCount = docEvidence.filter((e) => e.aiConfidence === 'high').length
            const partialCount = docEvidence.filter((e) => e.aiConfidence === 'medium').length

            return (
              <div key={doc.id} className="rounded border border-gray-400 bg-white">
                {/* Document Header Card */}
                <div className="p-4">
                  <div className="flex items-start gap-3">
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
                          {doc.documentType}
                        </span>
                      </div>

                      {/* Stats */}
                      <p className="mt-1 text-xs text-gray-700">
                        {docEvidence.length} claims, {verifiedCount} verified, {partialCount} partial
                      </p>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-2">
                      <button
                        className="rounded border border-gray-400 px-3 py-1 text-xs font-medium text-gray-700 hover:bg-gray-100"
                      >
                        Re-analyse
                      </button>
                      <button
                        onClick={() =>
                          setExpandedDocs((prev) =>
                            prev.includes(doc.id) ? prev.filter((id) => id !== doc.id) : [...prev, doc.id],
                          )
                        }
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
                                {evidence.sourceExtract && (
                                  <p className="mt-2 text-xs text-gray-500 italic">
                                    &ldquo;{evidence.sourceExtract}&rdquo;
                                  </p>
                                )}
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
  )


  return (
    <ReportLayout header={reportHeader} sidebar={sidebar}>
      {mainTab === 'sections' && (selectedSection ? sectionDetailContent : sectionsListContent)}
      {mainTab === 'todos' && todosContent}
      {mainTab === 'documents' && documentsContent}
    </ReportLayout>
  )
}
