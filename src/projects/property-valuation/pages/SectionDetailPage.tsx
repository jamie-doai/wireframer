import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Tabs } from '../../../components/ui/Tabs'
import { Alert } from '../../../components/ui/Alert'
import { PropertyValuationLayout } from '../components/PropertyValuationLayout'
import data from '../data/property-valuation.json'

// Field renderer component with AI indicators
function FieldRenderer({ field }: { field: typeof data.reportSections[0]['fields'][0] }) {
  const hasValue = field.value !== null && field.value !== undefined && field.value !== ''
  const isAiExtracted = hasValue && field.value !== null

  // Helper to safely get string value for inputs
  const getStringValue = (val: unknown): string => {
    if (val === null || val === undefined) return ''
    if (typeof val === 'boolean') return ''
    return String(val)
  }

  const renderField = () => {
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
      case 'select':
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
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
  }

  return (
    <div className="space-y-1">
      <label className="block text-sm font-medium text-gray-900">
        {field.label}
        {field.required && <span className="text-gray-900">*</span>}
      </label>
      {renderField()}
      <div className="flex items-center justify-between">
        <p className="text-xs text-gray-700">{field.helpText}</p>
        {isAiExtracted && (
          <span className="rounded bg-gray-100 px-2 py-0.5 text-xs text-gray-700">AI extracted</span>
        )}
      </div>
    </div>
  )
}

export default function SectionDetailPage() {
  const { sectionKey } = useParams<{ sectionKey: string }>()
  const [activeTab, setActiveTab] = useState('todo')

  const section = data.reportSections.find((s) => s.sectionKey === sectionKey)
  const evidenceItems = data.evidenceItems.filter((e) => e.sectionKey === sectionKey)

  // Sidebar with all sections
  const sidebarContent = (
    <div className="p-4">
      <p className="mb-3 text-xs font-semibold uppercase text-gray-700">Report Sections</p>
      <div className="space-y-1">
        {data.reportSections.map((s) => (
          <Link
            key={s.sectionKey}
            to="/val/report"
            className={`block rounded px-3 py-2 text-sm ${
              s.sectionKey === sectionKey
                ? 'bg-gray-900 text-white'
                : 'text-gray-800 hover:bg-gray-100'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="truncate">{s.sectionLabel}</span>
              {s.status === 'completed' && <span className="text-xs opacity-70">✓</span>}
            </div>
          </Link>
        ))}
      </div>
    </div>
  )

  const tabItems = [
    { label: 'To Do', value: 'todo' },
    { label: `Evidence (${evidenceItems.length})`, value: 'evidence' },
  ]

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
          {activeTab === 'todo' && (
            <div className="space-y-6">

              {/* AI Overview */}
              {section.aiOverview && (
                <Alert type="info">
                  <strong>AI Overview:</strong> {section.aiOverview}
                </Alert>
              )}

              {/* Check on Site Items */}
              {section.checkOnSite && section.checkOnSite.length > 0 && (
                <div className="space-y-3">
                  <h3 className="font-semibold text-gray-900">Check on Site</h3>
                  <div className="space-y-2">
                    {section.checkOnSite.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-3 rounded border border-gray-200 bg-white p-3">
                        <input type="checkbox" className="mt-0.5 h-4 w-4 border-gray-400" />
                        <span className="text-sm text-gray-800">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* User Commentary */}
              <div className="space-y-2">
                <h3 className="font-semibold text-gray-900">User Commentary</h3>
                <textarea
                  placeholder="Add extra notes or commentary here..."
                  rows={3}
                  className="w-full rounded border border-gray-400 bg-white px-3 py-2 text-sm text-gray-800 placeholder-gray-400"
                />
              </div>

              {/* Data Fields */}
              <div className="space-y-6">
                <h3 className="font-semibold text-gray-900">Data Fields</h3>
                <div className="space-y-4">
                  {section.fields.map((field) => (
                    <FieldRenderer key={field.key} field={field} />
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'evidence' && (
            <div className="space-y-4">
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

                    {evidence.valuerEditNotes && (
                      <p className="mt-2 text-xs text-gray-700">
                        <span className="font-medium">Edit notes:</span> {evidence.valuerEditNotes}
                      </p>
                    )}

                    <div className="mt-4 flex gap-2">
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
      </div>
    </PropertyValuationLayout>
  )
}
