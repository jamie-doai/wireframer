import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PropertyValuationLayout } from '../components/PropertyValuationLayout'
import data from '../data/property-valuation.json'

export default function SubmitReportPage() {
  const [checks, setChecks] = useState({
    allSectionsReviewed: false,
    evidenceReviewed: false,
    valuationComplete: false,
  })
  const [sectionViews, setSectionViews] = useState<Record<string, 'report' | 'data' | 'analysis'>>({})

  const toggleCheck = (key: keyof typeof checks) => {
    setChecks((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const setSectionView = (sectionKey: string, view: 'report' | 'data' | 'analysis') => {
    setSectionViews((prev) => ({ ...prev, [sectionKey]: view }))
  }

  const completedSections = data.reportSections.filter((s) => s.generatedReportText).length
  const totalSections = data.reportSections.length
  const evidenceItems = data.evidenceItems.length
  const reviewedEvidence = data.evidenceItems.filter((e) => e.valuerReviewed).length

  return (
    <PropertyValuationLayout>
      <div className="px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Submit Report</h1>
          <p className="mt-1 text-gray-700">Final review before submission</p>
        </div>

        {/* Property Summary */}
        <div className="mb-8 rounded border border-gray-400 bg-white p-6">
          <h2 className="mb-4 text-lg font-semibold text-gray-900">Property Summary</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <p className="text-sm text-gray-700">Property Address</p>
              <p className="font-medium text-gray-900">{data.propertyInfo.address}</p>
            </div>
            <div>
              <p className="text-sm text-gray-700">Valuation Date</p>
              <p className="font-medium text-gray-900">{data.propertyInfo.valuationDate}</p>
            </div>
            <div>
              <p className="text-sm text-gray-700">Valuer</p>
              <p className="font-medium text-gray-900">{data.propertyInfo.assignedValuer}</p>
            </div>
            <div>
              <p className="text-sm text-gray-700">Client</p>
              <p className="font-medium text-gray-900">{data.propertyInfo.clientName}</p>
            </div>
            <div>
              <p className="text-sm text-gray-700">Purpose</p>
              <p className="font-medium text-gray-900">{data.propertyInfo.purpose}</p>
            </div>
            <div>
              <p className="text-sm text-gray-700">Matter ID</p>
              <p className="font-medium text-gray-900">#{data.propertyInfo.id}</p>
            </div>
          </div>
        </div>

        {/* Full Written Report */}
        <div className="mb-8 rounded border border-gray-400 bg-white">
          <div className="border-b border-gray-400 bg-gray-100 p-4">
            <h2 className="text-lg font-semibold text-gray-900">Full Written Report</h2>
            <p className="text-sm text-gray-700">
              {completedSections} of {totalSections} sections completed
            </p>
          </div>

          <div className="divide-y divide-gray-200">
            {data.reportSections.map((section) => {
              const hasContent = !!section.generatedReportText
              const currentView = sectionViews[section.sectionKey] || 'report'
              const sectionEvidence = data.evidenceItems.filter((e) => e.sectionKey === section.sectionKey)

              return (
                <div key={section.sectionKey} className="p-4">
                  {/* Section Header - Always visible */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className={`h-5 w-5 ${hasContent ? 'text-gray-900' : 'text-gray-300'}`}>
                        {hasContent ? '✓' : '○'}
                      </span>
                      <h3 className="font-medium text-gray-900">{section.sectionLabel}</h3>
                      {!hasContent && (
                        <span className="rounded border border-gray-400 px-2 py-0.5 text-xs text-gray-700">
                          Not written
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setSectionView(section.sectionKey, 'report')}
                        className={`rounded px-3 py-1 text-xs ${
                          currentView === 'report'
                            ? 'bg-gray-900 text-white'
                            : 'border border-gray-400 text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        Report
                      </button>
                      <button
                        onClick={() => setSectionView(section.sectionKey, 'data')}
                        className={`rounded px-3 py-1 text-xs ${
                          currentView === 'data'
                            ? 'bg-gray-900 text-white'
                            : 'border border-gray-400 text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        Gathered Data
                      </button>
                      <button
                        onClick={() => setSectionView(section.sectionKey, 'analysis')}
                        className={`rounded px-3 py-1 text-xs ${
                          currentView === 'analysis'
                            ? 'bg-gray-900 text-white'
                            : 'border border-gray-400 text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        Initial Analysis
                      </button>
                      <Link
                        to="/val/report-write"
                        className="ml-2 rounded border border-gray-400 px-3 py-1 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Edit
                      </Link>
                    </div>
                  </div>

                  {/* Always Expanded Content */}
                  <div className="mt-4 border-t border-gray-200 pt-4">
                    {currentView === 'report' && (
                      <div className="rounded border border-gray-200 bg-gray-50 p-4">
                        <p className="text-sm leading-relaxed text-gray-800">
                          {section.generatedReportText || 'No report text generated yet.'}
                        </p>
                      </div>
                    )}

                    {currentView === 'data' && (
                      <div className="space-y-4">
                        {/* Show data fields and onsite observations */}
                        <div className="space-y-2">
                          <p className="text-xs font-medium text-gray-700 uppercase">Data Fields</p>
                          <div className="grid gap-2 md:grid-cols-2">
                            {section.fields.map((field) => (
                              <div key={field.key} className="flex items-center justify-between rounded border border-gray-200 bg-white p-2">
                                <span className="text-xs text-gray-700">{field.label}</span>
                                <span className="text-xs font-medium text-gray-900">{field.value || '-'}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        {section.checkOnSite && section.checkOnSite.length > 0 && (
                          <div className="space-y-2">
                            <p className="text-xs font-medium text-gray-700 uppercase">Onsite Check Items</p>
                            <div className="space-y-1">
                              {section.checkOnSite.map((item, idx) => (
                                <div key={idx} className="flex items-center gap-2 text-sm text-gray-800">
                                  <span>•</span>
                                  <span>{item}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {currentView === 'analysis' && (
                      <div className="space-y-4">
                        {/* Show evidence and AI analysis */}
                        {sectionEvidence.length === 0 ? (
                          <p className="text-sm text-gray-700">No evidence items for this section.</p>
                        ) : (
                          sectionEvidence.map((evidence) => (
                            <div key={evidence.id} className="rounded border border-gray-400 bg-white p-3">
                              <p className="text-sm text-gray-900">{evidence.content}</p>
                              {evidence.aiGenerated && (
                                <span className="mt-1 inline-block rounded bg-gray-100 px-2 py-1 text-xs">
                                  AI: {evidence.aiConfidence}
                                </span>
                              )}
                            </div>
                          ))
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Evidence Summary */}
        <div className="mb-8 rounded border border-gray-400 bg-white p-6">
          <h2 className="mb-4 text-lg font-semibold text-gray-900">Evidence Summary</h2>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900">{evidenceItems}</p>
              <p className="text-sm text-gray-700">Total Evidence Items</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900">{reviewedEvidence}</p>
              <p className="text-sm text-gray-700">Reviewed</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900">{evidenceItems - reviewedEvidence}</p>
              <p className="text-sm text-gray-700">Pending Review</p>
            </div>
          </div>
        </div>

        {/* Final Checks */}
        <div className="mb-8 rounded border border-gray-400 bg-white p-6">
          <h2 className="mb-4 text-lg font-semibold text-gray-900">Final Checks</h2>
          <div className="space-y-3">
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={checks.allSectionsReviewed}
                onChange={() => toggleCheck('allSectionsReviewed')}
                className="h-4 w-4 border-gray-400"
              />
              <span className="text-sm text-gray-800">All sections reviewed and report text edited as needed</span>
            </label>
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={checks.evidenceReviewed}
                onChange={() => toggleCheck('evidenceReviewed')}
                className="h-4 w-4 border-gray-400"
              />
              <span className="text-sm text-gray-800">
                Evidence items reviewed ({reviewedEvidence} of {evidenceItems})
              </span>
            </label>
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={checks.valuationComplete}
                onChange={() => toggleCheck('valuationComplete')}
                className="h-4 w-4 border-gray-400"
              />
              <span className="text-sm text-gray-800">Valuation conclusions section is complete</span>
            </label>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-3">
          <button className="rounded border border-gray-400 bg-white px-6 py-3 font-medium text-gray-900 hover:bg-gray-100">
            Save Draft
          </button>
          <button className="rounded border border-gray-400 bg-white px-6 py-3 font-medium text-gray-900 hover:bg-gray-100">
            Export PDF
          </button>
          <button
            className={`rounded border px-6 py-3 font-medium ${
              checks.allSectionsReviewed && checks.evidenceReviewed
                ? 'border-gray-900 bg-gray-900 text-white hover:bg-gray-800'
                : 'cursor-not-allowed border-gray-400 bg-gray-300 text-gray-700'
            }`}
            disabled={!checks.allSectionsReviewed || !checks.evidenceReviewed}
          >
            Submit for Review
          </button>
        </div>

        {!checks.allSectionsReviewed && (
          <p className="mt-4 text-sm text-gray-700">Please complete all final checks before submitting.</p>
        )}
      </div>
    </PropertyValuationLayout>
  )
}
