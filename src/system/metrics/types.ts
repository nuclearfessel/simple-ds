export type CheckMetricsSummary = {
  total: number
  agreeCount: number
  driftCount: number
  notCheckedCount: number
  notMirroredCount: number
  byArea: Record<string, { total: number; agreeCount: number }>
}

export type CheckMetrics = {
  generatedAt: string
  measured: boolean
  overall: 'pass' | 'fail' | 'partial'
  lanes: Record<string, string>
  summary: CheckMetricsSummary
  interactions: {
    pass: boolean
    storyCount: number | null
    axe: string
    generatedAt: string | null
  }
  figma: {
    overall: string
    foundationsLiveParity: string
    patternsCompositionParity: string
    recipesCompositionParity: string
    foundationsHealth: Record<string, number> | null
    libraryParity: Record<string, unknown> | null
  }
}
