import { useEffect, useState } from 'react'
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

export default function OnsiteOverviewPage() {
  const [selectedSectionKey, setSelectedSectionKey] = useState<string | null>(null)
  const [completedItems, setCompletedItems] = useState<Record<string, number[]>>(() =>
    readOnsiteCompletedItemsFromStorage(),
  )
  const [sectionProgress, setSectionProgress] = useState<Record<string, 'not-started' | 'in-progress' | 'complete'>>({})
  const [sectionTab, setSectionTab] = useState<'todo' | 'evidence'>('todo')
  const [mainTab, setMainTab] = useState<'sections' | 'onsite' | 'documents'>('sections')
  const [expandedDocs, setExpandedDocs] = useState<string[]>([])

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

  useEffect(() => {
    try {
      sessionStorage.setItem(ONSITE_COMPLETED_STORAGE_KEY, JSON.stringify(completedItems))
    } catch {
      /* ignore quota or private mode */
    }
  }, [completedItems])

  const toggleTodoItem = (sectionKey: string, idx: number) => {
    setCompletedItems((prev) => {
      const sectionCompleted = prev[sectionKey] || []
      const newCompleted = sectionCompleted.includes(idx)
        ? sectionCompleted.filter((i) => i !== idx)
        : [...sectionCompleted, idx]
      return { ...prev, [sectionKey]: newCompleted }
    })
  }

  const markSectionProgress = (sectionKey: string, status: 'not-started' | 'in-progress' | 'complete') => {
    setSectionProgress((prev) => ({ ...prev, [sectionKey]: status }))
  }

  const getStatusBadge = (sectionKey: string, status: string) => {
    const progress = sectionProgress[sectionKey]
    if (progress === 'complete' || status === 'completed') {
      return <span className="rounded border border-gray-900 bg-gray-900 px-2 py-1 text-xs text-white">Completed</span>
    }
    if (progress === 'in-progress') {
      return <span className="rounded border border-gray-400 bg-gray-100 px-2 py-1 text-xs text-gray-900">In Progress</span>
    }
    return <span className="rounded border border-gray-400 bg-white px-2 py-1 text-xs text-gray-700">Not Started</span>
  }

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

  // Report Header Component
  const reportHeader = (
    <div className="px-6 py-4">
      {/* Title Row */}
      <div className="mb-4 flex items-center justify-between">
        <div>
          <div className="flex items-baseline gap-3">
            <h1 className="text-2xl font-bold text-gray-900">Onsite Inspection</h1>
            <span className="text-2xl font-bold text-gray-900">•</span>
            <h2 className="text-2xl font-bold text-gray-900">{data.propertyInfo.address}</h2>
          </div>
          <p className="mt-1 text-sm text-gray-700">
            {data.propertyInfo.propertyType} • {Object.values(sectionProgress).filter((s) => s === 'complete').length} of {data.reportSections.length} sections complete
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="rounded border border-gray-400 bg-white px-4 py-2 text-sm font-medium text-gray-900 hover:bg-gray-100">
            Save Progress
          </button>
          <Link
            to="/val/onsite-complete"
            className="rounded border border-gray-900 bg-gray-900 px-6 py-2 font-medium text-white hover:bg-gray-800"
          >
            Site Check Complete
          </Link>
        </div>
      </div>

      {/* Main Tabs */}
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
            onClick={() => setMainTab('onsite')}
            className={`border-b-2 px-4 py-2 text-sm font-medium ${
              mainTab === 'onsite'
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
              setSectionTab('todo')
            }}
            className={`block w-full rounded px-3 py-2 text-left text-sm ${
              selectedSectionKey === section.sectionKey
                ? 'bg-gray-900 text-white'
                : 'text-gray-800 hover:bg-gray-100'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="truncate">{section.sectionLabel}</span>
              {(sectionProgress[section.sectionKey] === 'complete' || section.status === 'completed') && (
                <span className="text-xs opacity-70">✓</span>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  ) : null

  // Editable field renderer for onsite mode
  const renderEditableField = (field: typeof data.reportSections[0]['fields'][0]) => {
    const hasValue = field.value !== null && field.value !== undefined && field.value !== ''

    const getStringValue = (val: unknown): string => {
      if (val === null || val === undefined) return ''
      if (typeof val === 'boolean') return ''
      return String(val)
    }

    const input = (() => {
      switch (field.type) {
        case 'textarea':
          return (
            <textarea
              defaultValue={getStringValue(field.value)}
              placeholder={field.placeholder}
              rows={4}
              className="w-full border border-gray-400 bg-white px-3 py-2 text-sm text-gray-800 placeholder-gray-400"
            />
          )
        case 'select': {
          const options = (field as unknown as { options?: string[] }).options || []
          return (
            <select
              defaultValue={getStringValue(field.value)}
              className="w-full border border-gray-400 bg-white px-3 py-2 text-sm text-gray-800"
            >
              <option value="">Select...</option>
              {options.map((opt: string) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          )
        }
        case 'boolean':
          return (
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                defaultChecked={field.value === true}
                className="h-4 w-4 border border-gray-400"
              />
              <span className="text-sm text-gray-700">Yes / True</span>
            </div>
          )
        case 'date':
          return (
            <input
              type="date"
              defaultValue={getStringValue(field.value)}
              className="w-full border border-gray-400 bg-white px-3 py-2 text-sm text-gray-800"
            />
          )
        case 'number':
          return (
            <input
              type="number"
              defaultValue={getStringValue(field.value)}
              placeholder={field.placeholder}
              className="w-full border border-gray-400 bg-white px-3 py-2 text-sm text-gray-800 placeholder-gray-400"
            />
          )
        default:
          return (
            <input
              type="text"
              defaultValue={getStringValue(field.value)}
              placeholder={field.placeholder}
              className="w-full border border-gray-400 bg-white px-3 py-2 text-sm text-gray-800 placeholder-gray-400"
            />
          )
      }
    })()

    return (
      <div className="space-y-1">
        <label className="block text-sm font-medium text-gray-900">
          {field.label}
          {field.required && <span className="text-gray-900">*</span>}
        </label>
        <div className="relative">
          {input}
          {hasValue && (
            <div className="absolute right-2 top-2">
              <span className="rounded bg-gray-100 px-2 py-0.5 text-xs text-gray-700">Verified</span>
            </div>
          )}
        </div>
        <p className="text-xs text-gray-700">{field.helpText}</p>
      </div>
    )
  }

  // Section Detail Content
  const sectionDetailContent = selectedSection ? (
    <div className="space-y-6">
      {/* Subsection Header with section name and actions */}
      <div className="flex items-center justify-between border-b border-gray-400 pb-4">
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-bold text-gray-900">{selectedSection.sectionLabel}</h2>
          <span className="rounded border border-gray-900 bg-gray-900 px-3 py-1 text-xs font-medium text-white">
            ONSITE MODE
          </span>
        </div>
        <button
          onClick={() => markSectionProgress(selectedSection.sectionKey, 'complete')}
          className="rounded border border-gray-900 bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800"
        >
          Mark as Complete
        </button>
      </div>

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
          {selectedSection.aiOverview && (
            <div className="rounded border border-gray-400 bg-gray-100 p-4">
              <p className="text-xs font-medium text-gray-700 uppercase">AI Overview</p>
              <p className="mt-1 text-sm text-gray-800">{selectedSection.aiOverview}</p>
            </div>
          )}

          {/* Check on Site Items - Interactive */}
          {selectedSection.checkOnSite && selectedSection.checkOnSite.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-semibold text-gray-900">Check on Site</h3>
              <div className="space-y-2">
                {selectedSection.checkOnSite.map((item, idx) => {
                  const isCompleted = (completedItems[selectedSection.sectionKey] || []).includes(idx)
                  return (
                    <div
                      key={idx}
                      className={`flex items-start gap-3 rounded border p-3 ${
                        isCompleted ? 'border-gray-400 bg-gray-50' : 'border-gray-200 bg-white'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isCompleted}
                        onChange={() => toggleTodoItem(selectedSection.sectionKey, idx)}
                        className="mt-0.5 h-4 w-4 border-gray-400"
                      />
                      <span className={`text-sm ${isCompleted ? 'text-gray-700 line-through' : 'text-gray-800'}`}>
                        {item}
                      </span>
                      {isCompleted && (
                        <span className="ml-auto text-xs text-gray-700">✓ Verified on site</span>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* User Commentary */}
          <div className="space-y-2">
            <h3 className="font-semibold text-gray-900">Onsite Notes</h3>
            <textarea
              placeholder="Record observations from the site visit..."
              rows={3}
              className="w-full rounded border border-gray-400 bg-white px-3 py-2 text-sm text-gray-800 placeholder-gray-400"
            />
          </div>

          {/* Data Fields - Editable */}
          <div className="space-y-6">
            <h3 className="font-semibold text-gray-900">Verify Data Fields</h3>
            <div className="space-y-4">
              {selectedSection.fields.map((field) => (
                <div key={field.key}>{renderEditableField(field)}</div>
              ))}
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
                <div className="mt-3 flex gap-2">
                  <button className="rounded border border-gray-400 px-3 py-1 text-xs text-gray-700 hover:bg-gray-100">
                    Flag for Review
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Navigation - Back/Forward buttons only */}
      <div className="mt-8 flex items-center justify-between border-t border-gray-400 pt-6">
        <div>
          {prevSection && (
            <button
              onClick={() => {
                setSelectedSectionKey(prevSection.sectionKey)
                setSectionTab('todo')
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
                setSectionTab('todo')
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
          <p className="text-xs text-gray-700 uppercase">Items to Check</p>
          <p className="text-2xl font-bold text-gray-900">{allTodoItems.length}</p>
        </div>
        <div className="rounded border border-gray-400 bg-white p-4">
          <p className="text-xs text-gray-700 uppercase">Completed</p>
          <p className="text-2xl font-bold text-gray-900">
            {Object.values(sectionProgress).filter((s) => s === 'complete').length}
          </p>
        </div>
      </div>

      {/* Sections List */}
      <div className="space-y-3">
        <h3 className="font-semibold text-gray-900">All Sections</h3>
        {data.reportSections.map((section) => (
          <button
            key={section.sectionKey}
            onClick={() => setSelectedSectionKey(section.sectionKey)}
            className="flex w-full items-center justify-between rounded border border-gray-400 bg-white p-4 text-left hover:bg-gray-50"
          >
            <div>
              <div className="flex items-center gap-3">
                <h4 className="font-medium text-gray-900">{section.sectionLabel}</h4>
                {getStatusBadge(section.sectionKey, section.status)}
              </div>
              <p className="mt-1 text-sm text-gray-700">
                {(section.checkOnSite || []).length} items to check • {section.fields.length} fields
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

  // To Do Onsite Tab Content
  const onsiteListContent = (
    <div className="space-y-6">
      {Object.entries(groupedTodos).map(([sectionLabel, items]) => (
        <div key={sectionLabel} className="space-y-3">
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
      {Object.keys(groupedTodos).length === 0 && (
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
      {mainTab === 'onsite' && onsiteListContent}
      {mainTab === 'documents' && documentsContent}
    </ReportLayout>
  )
}
