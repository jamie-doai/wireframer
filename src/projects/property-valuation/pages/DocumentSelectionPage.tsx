import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PropertyValuationLayout } from '../components/PropertyValuationLayout'
import data from '../data/property-valuation.json'

export default function DocumentSelectionPage() {
  const [selectedDocs, setSelectedDocs] = useState<string[]>(
    data.documents
      .filter((d) => d.documentType === 'previous_report')
      .map((d) => d.id)
  )

  const groupedDocs = data.documents.reduce((acc, doc) => {
    if (!acc[doc.folderName]) acc[doc.folderName] = []
    acc[doc.folderName].push(doc)
    return acc
  }, {} as Record<string, typeof data.documents>)

  const folderOrder = ['Deletions', 'Legal', 'Evidence', 'Photos']
  const orderedFolders = folderOrder.filter((f) => groupedDocs[f])

  const toggleDoc = (id: string) => {
    setSelectedDocs((prev) =>
      prev.includes(id) ? prev.filter((d) => d !== id) : [...prev, id]
    )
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

  return (
    <PropertyValuationLayout>
      <div className="px-6 py-8">
        {/* Header with Start Analysis button */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-700">Matter #{data.propertyInfo.id}</p>
              <h1 className="text-2xl font-bold text-gray-900">{data.propertyInfo.address}</h1>
              <p className="mt-1 text-gray-700">Select documents for AI analysis</p>
            </div>
            <div className="flex items-center gap-4">
              <p className="text-sm text-gray-700">{selectedDocs.length} documents selected</p>
              <Link
                to="/val/loading"
                className={`rounded px-6 py-3 font-medium ${
                  selectedDocs.length > 0
                    ? 'border border-gray-900 bg-gray-900 text-white hover:bg-gray-800'
                    : 'cursor-not-allowed border border-gray-400 bg-gray-300 text-gray-700'
                }`}
              >
                Start Analysis
              </Link>
            </div>
          </div>
        </div>

        {/* Documents grouped by folder */}
        <div className="space-y-8">
          {orderedFolders.map((folderName) => (
            <div key={folderName} className="space-y-4">
              <h2 className="text-lg font-semibold text-gray-900">{folderName}</h2>
              <div className="rounded border border-gray-400">
                <table className="w-full">
                  <thead className="border-b border-gray-400 bg-gray-100">
                    <tr>
                      <th className="w-12 px-4 py-3 text-left"></th>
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
                          <input
                            type="checkbox"
                            checked={selectedDocs.includes(doc.id)}
                            onChange={() => toggleDoc(doc.id)}
                            className="h-4 w-4 border-gray-400"
                          />
                        </td>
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

        {/* CTA */}
        <div className="mt-8 flex items-center justify-between border-t border-gray-400 pt-6">
          <div className="text-sm text-gray-700">
            <p>Previous reports are pre-selected for comparison analysis</p>
          </div>
          <Link
            to="/val/loading"
            className={`rounded px-6 py-3 font-medium ${
              selectedDocs.length > 0
                ? 'border border-gray-900 bg-gray-900 text-white hover:bg-gray-800'
                : 'cursor-not-allowed border border-gray-400 bg-gray-300 text-gray-700'
            }`}
          >
            Analyze {selectedDocs.length} Selected Documents
          </Link>
        </div>
      </div>
    </PropertyValuationLayout>
  )
}
