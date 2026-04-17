import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Tabs } from '../../../components/ui/Tabs'
import { PropertyValuationLayout } from '../components/PropertyValuationLayout'
import data from '../data/property-valuation.json'

export default function ReportWritingPage() {
  const { sectionKey } = useParams<{ sectionKey: string }>()
  const [activeTab, setActiveTab] = useState('report')
  const [reportText, setReportText] = useState('')

  const section = data.reportSections.find((s) => s.sectionKey === sectionKey)
  const evidenceItems = data.evidenceItems.filter((e) => e.sectionKey === sectionKey)

  // Initialize report text from section data
  useState(() => {
    if (section?.generatedReportText) {
      setReportText(section.generatedReportText)
    }
  })

  // Sidebar with all sections
  const sidebarContent = (
    <div className="p-4">
      <p className="mb-3 text-xs font-semibold uppercase text-gray-700">Report Sections</p>
      <div className="space-y-1">
        {data.reportSections.map((s) => (
          <Link
            key={s.sectionKey}
            to={`/val/report-write/${s.sectionKey}`}
            className={`block rounded px-3 py-2 text-sm ${
              s.sectionKey === sectionKey
                ? 'bg-gray-900 text-white'
                : 'text-gray-800 hover:bg-gray-100'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="truncate">{s.sectionLabel}</span>
              {s.generatedReportText && <span className="text-xs opacity-70">✓</span>}
            </div>
          </Link>
        ))}
      </div>
    </div>
  )

  const tabItems = [
    { label: 'Report', value: 'report' },
    { label: 'Structure', value: 'structure' },
    { label: `Evidence (${evidenceItems.length})`, value: 'evidence' },
  ]

  const currentSectionIndex = data.reportSections.findIndex((s) => s.sectionKey === sectionKey)
  const prevSection = currentSectionIndex > 0 ? data.reportSections[currentSectionIndex - 1] : null
  const nextSection = currentSectionIndex < data.reportSections.length - 1 ? data.reportSections[currentSectionIndex + 1] : null

  if (!section) {
    return (
      <PropertyValuationLayout sectionSidebar={sidebarContent}>
        <div className="px-6 py-8">
          <p className="text-gray-700">Section not found</p>
        </div>
      </PropertyValuationLayout>
    )
  }

  return (
    <PropertyValuationLayout sectionSidebar={sidebarContent}>
      <div className="px-6 py-8">
        {/* Subsection Header with section name and actions */}
        <div className="mb-6 flex items-center justify-between border-b border-gray-400 pb-4">
          <h2 className="text-xl font-bold text-gray-900">{section.sectionLabel}</h2>
          <button className="rounded border border-gray-900 bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800">
            Mark as Complete
          </button>
        </div>

        {/* Tabs */}
        <Tabs items={tabItems} active={activeTab} onChange={setActiveTab} />

        {/* Tab Content */}
        <div className="mt-6 space-y-6">
          {activeTab === 'report' && (
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-gray-900">Generated Report Text</h3>
                  <span className="text-xs text-gray-700">AI-generated, editable below</span>
                </div>
                <div className="rounded border border-gray-200 bg-gray-50 p-4">
                  <p className="text-sm leading-relaxed text-gray-800">
                    {section.generatedReportText || 'No report text generated yet.'}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="font-semibold text-gray-900">Edit Report Text</h3>
                <textarea
                  value={reportText || section.generatedReportText || ''}
                  onChange={(e) => setReportText(e.target.value)}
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

          {activeTab === 'structure' && (
            <div className="space-y-6">
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-900">Section Data</h3>
                <p className="text-sm text-gray-700">Edit field values below. These will update the report generation.</p>
              </div>

              {/* AI Overview */}
              {section.aiOverview && (
                <div className="rounded border border-gray-400 bg-gray-100 p-4">
                  <p className="text-xs font-medium text-gray-700 uppercase">AI Overview</p>
                  <p className="mt-1 text-sm text-gray-800">{section.aiOverview}</p>
                </div>
              )}

              {/* Check on Site Items */}
              {section.checkOnSite && section.checkOnSite.length > 0 && (
                <div className="space-y-3">
                  <h3 className="font-medium text-gray-900">Check on Site Items</h3>
                  <div className="space-y-2">
                    {section.checkOnSite.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-3 rounded border border-gray-200 bg-white p-3">
                        <input type="checkbox" defaultChecked className="h-4 w-4 border-gray-400" />
                        <span className="text-sm text-gray-800">{item}</span>
                        <span className="ml-auto text-xs text-gray-700">Verified</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Data Fields - Editable */}
              <div className="space-y-4">
                <h3 className="font-medium text-gray-900">Data Fields</h3>
                <div className="space-y-4">
                  {section.fields.map((field) => {
                    // Helper to safely get string value for inputs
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
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'evidence' && (
            <div className="space-y-4">
              <div className="space-y-2">
                <h3 className="font-semibold text-gray-900">Evidence Items</h3>
                <p className="text-sm text-gray-700">Review and edit evidence notes below.</p>
              </div>

              {evidenceItems.length === 0 ? (
                <div className="rounded border border-gray-400 bg-gray-100 p-8 text-center">
                  <p className="text-gray-700">No evidence items for this section</p>
                </div>
              ) : (
                evidenceItems.map((evidence) => (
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

                    {/* Editable notes */}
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
            </div>
          )}
        </div>

        {/* Navigation between sections */}
        <div className="mt-8 flex items-center justify-between border-t border-gray-400 pt-6">
          <div>
            {prevSection && (
              <Link
                to="/val/report-write"
                className="flex items-center gap-2 text-sm text-gray-700 hover:text-gray-900"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to Report Writing
              </Link>
            )}
          </div>

          <div className="flex gap-3">
            <button className="rounded border border-gray-400 bg-white px-4 py-2 text-sm font-medium text-gray-900 hover:bg-gray-100">
              Save Draft
            </button>
            <Link
              to="/val/report-write"
              className="rounded border border-gray-900 bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800"
            >
              Back to Report Writing
            </Link>
          </div>

          <div>
            {nextSection && (
              <Link
                to="/val/report-write"
                className="flex items-center gap-2 text-sm text-gray-700 hover:text-gray-900"
              >
                Back to Report Writing
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            )}
          </div>
        </div>
      </div>
    </PropertyValuationLayout>
  )
}
