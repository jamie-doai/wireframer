import { Link } from 'react-router-dom'
import { PropertyValuationLayout } from '../components/PropertyValuationLayout'
import data from '../data/property-valuation.json'

export default function OnsiteCompletePage() {
  const completedSections = data.reportSections.filter((s) => s.status === 'completed').length
  const partialSections = data.reportSections.filter((s) => s.status === 'partial').length
  const emptySections = data.reportSections.filter((s) => s.status === 'empty').length

  const incompleteSections = data.reportSections.filter((s) => s.status !== 'completed')
  const flaggedItems = data.evidenceItems.filter((e) => e.flaggedForOnsite)

  return (
    <PropertyValuationLayout>
      <div className="px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Site Check Complete</h1>
          <p className="mt-1 text-gray-700">{data.propertyInfo.address}</p>
        </div>

        {/* Stats Summary */}
        <div className="mb-8 grid grid-cols-3 gap-4">
          <div className="rounded border border-gray-400 bg-white p-4">
            <p className="text-sm text-gray-700">Sections Completed</p>
            <p className="mt-1 text-3xl font-bold text-gray-900">{completedSections}</p>
            <p className="text-xs text-gray-700">of {data.reportSections.length} total</p>
          </div>
          <div className="rounded border border-gray-400 bg-white p-4">
            <p className="text-sm text-gray-700">Sections Remaining</p>
            <p className="mt-1 text-3xl font-bold text-gray-900">{partialSections + emptySections}</p>
            <p className="text-xs text-gray-700">{partialSections} partial, {emptySections} empty</p>
          </div>
          <div className="rounded border border-gray-400 bg-white p-4">
            <p className="text-sm text-gray-700">Flagged Items</p>
            <p className="mt-1 text-3xl font-bold text-gray-900">{flaggedItems.length}</p>
            <p className="text-xs text-gray-700">need attention</p>
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {/* Incomplete Sections */}
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-gray-900">Incomplete Sections</h2>
            {incompleteSections.length === 0 ? (
              <div className="rounded border border-gray-400 bg-gray-100 p-6 text-center">
                <p className="text-gray-700">All sections complete</p>
              </div>
            ) : (
              <div className="space-y-3">
                {incompleteSections.map((section) => (
                  <Link
                    key={section.sectionKey}
                    to="/val/onsite"
                    className="flex items-center justify-between rounded border border-gray-400 bg-white p-4 hover:bg-gray-50"
                  >
                    <div>
                      <p className="font-medium text-gray-900">{section.sectionLabel}</p>
                      <p className="text-sm text-gray-700">
                        {section.fields.filter((f) => f.value).length} of {section.fields.length} fields
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span
                        className={`rounded px-2 py-1 text-xs ${
                          section.status === 'partial'
                            ? 'border border-gray-400 bg-gray-100 text-gray-900'
                            : 'border border-gray-400 bg-white text-gray-700'
                        }`}
                      >
                        {section.status}
                      </span>
                      <svg className="h-5 w-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Flagged Items */}
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-gray-900">Flagged for Review</h2>
            {flaggedItems.length === 0 ? (
              <div className="rounded border border-gray-400 bg-gray-100 p-6 text-center">
                <p className="text-gray-700">No flagged items</p>
              </div>
            ) : (
              <div className="space-y-3">
                {flaggedItems.slice(0, 3).map((item) => {
                  const section = data.reportSections.find((s) => s.sectionKey === item.sectionKey)
                  return (
                    <div key={item.id} className="rounded border border-gray-400 bg-white p-4">
                      <p className="text-sm text-gray-900">{item.content.substring(0, 100)}...</p>
                      <p className="mt-1 text-xs text-gray-700">
                        {section?.sectionLabel} • {item.fieldKey}
                      </p>
                    </div>
                  )
                })}
                {flaggedItems.length > 3 && (
                  <p className="text-sm text-gray-700">+ {flaggedItems.length - 3} more flagged items</p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-8 border-t border-gray-400 pt-6">
          <Link
            to="/val/report-write"
            className="inline-block rounded border border-gray-900 bg-gray-900 px-6 py-3 font-medium text-white hover:bg-gray-800"
          >
            Confirm Site Check Done → Start Report Writing
          </Link>
          <p className="mt-2 text-sm text-gray-700">
            You can continue to report writing with {incompleteSections.length} incomplete sections
          </p>
        </div>
      </div>
    </PropertyValuationLayout>
  )
}
