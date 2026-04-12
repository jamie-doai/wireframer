export interface FlowStep {
  label: string
  route: string
}

export interface FlowDef {
  id: string
  title: string
  description: string
  persona: string
  diagram: string
  steps: FlowStep[]
}
