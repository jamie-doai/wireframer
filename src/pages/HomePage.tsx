import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { usePrototype } from '../context/PrototypeContext'
import { prototype } from '../config/prototype'

export default function HomePage() {
  const { flows, setFlow } = usePrototype()
  const navigate = useNavigate()
  const [showSplash, setShowSplash] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 1500)
    return () => clearTimeout(timer)
  }, [])

  const handleFlowSelect = (flowId: string, firstRoute: string) => {
    setFlow(flowId)
    navigate(firstRoute)
  }

  if (showSplash) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white">
        <h1 className="text-6xl font-medium text-gray-800">{prototype.name}</h1>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white px-6 py-16">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-4xl font-medium text-gray-800">Flows</h1>
        <p className="mt-2 text-gray-800">Select a flow to begin.</p>

        {flows.length === 0 ? (
          <div className="mt-12 border-2 border-dashed border-gray-400 p-12 text-center">
            <p className="text-gray-800">No flows found</p>
            <p className="mt-1 text-sm text-gray-800">Add a .json file to src/flows/</p>
          </div>
        ) : (
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {flows.map((flow) => (
              <button
                key={flow.id}
                onClick={() => handleFlowSelect(flow.id, flow.steps[0].route)}
                className="border border-gray-400 bg-gray-200 px-6 py-6 text-left transition hover:bg-gray-100"
              >
                <div className="flex items-baseline justify-between">
                  <h2 className="text-lg font-medium text-gray-800">{flow.title}</h2>
                  <span className="text-xs text-gray-800">{flow.steps.length} steps</span>
                </div>
                <p className="mt-2 text-sm text-gray-800">Persona: {flow.persona}</p>
                <p className="mt-2 text-sm text-gray-800">{flow.description}</p>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
