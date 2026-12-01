export type StatusTag = 'Agree' | 'Drift' | 'N/A' | 'Not mirrored' | 'Not checked'

export type SystemArea = 'Foundations' | 'Components' | 'Patterns' | 'Recipes' | 'Guidelines'

export type StatusCheck = {
  id: string
  label: string
  status: StatusTag
  detail?: string
}

export type SurfaceStatus = {
  area: SystemArea
  name: string
  storybookTitle: string
  docsHref: string
  figmaHref: string | null
  checks: StatusCheck[]
  agrees: boolean
}

export type DesignSystemStatusSummary = {
  total: number
  agreeCount: number
  notMirroredCount: number
  driftCount: number
  notCheckedCount: number
  byArea: Record<SystemArea, { total: number; agreeCount: number }>
}

export type ContractProp = {
  name: string
  values?: string[]
  bindings: {
    figma: { pairWith?: string; omit?: true }
  }
}

export type Contract = {
  name: string
  figma: {
    source: 'figma' | 'code'
    fileKey: string
    nodeId?: string
  }
  storybook: { title: string }
  props: ContractProp[]
}

export const FOUNDATIONS_FILE_KEY = 'tb6xrgqtemqZobLxnZw1Dd'
export const COMPONENTS_FILE_KEY = 'c4gC14LDU788zhrMOZQk35'

export const SYSTEM_AREA_ORDER: SystemArea[] = [
  'Foundations',
  'Components',
  'Patterns',
  'Recipes',
  'Guidelines',
]

export function storyTitleToDocsHref(title: string): string {
  const slug = title
    .split('/')
    .map((part) =>
      part
        .toLowerCase()
        .replace(/&/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, ''),
    )
    .join('-')
  return `?path=/docs/${slug}--docs`
}

/** `storyId` is the Storybook export id (kebab), e.g. `image-content`, `log-in`. */
export function storyTitleToStoryHref(title: string, storyId: string): string {
  const slug = title
    .split('/')
    .map((part) =>
      part
        .toLowerCase()
        .replace(/&/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, ''),
    )
    .join('-')
  return `?path=/story/${slug}--${storyId}`
}

function figmaHref(fileKey: string, nodeId?: string): string {
  if (!nodeId) return `https://www.figma.com/design/${fileKey}`
  return `https://www.figma.com/design/${fileKey}?node-id=${nodeId.replace(':', '-')}`
}

function surfaceAgrees(checks: StatusCheck[]): boolean {
  return !checks.some((c) => c.status === 'Drift')
}

function makeSurface(
  partial: Omit<SurfaceStatus, 'agrees' | 'docsHref'> & { docsHref?: string },
): SurfaceStatus {
  const docsHref = partial.docsHref ?? storyTitleToDocsHref(partial.storybookTitle)
  return {
    ...partial,
    docsHref,
    agrees: surfaceAgrees(partial.checks),
  }
}

/** Foundations: Figma library ↔ generated tokens ↔ Storybook ↔ published package */
export function buildFoundationsSurfaces(): SurfaceStatus[] {
  const catalog: Array<{
    name: string
    storybookTitle: string
    focus: string
  }> = [
    {
      name: 'Color / Primitives',
      storybookTitle: 'Foundations/Color/Primitives',
      focus: 'Raw palette steps exported from Foundations',
    },
    {
      name: 'Color / Semantic',
      storybookTitle: 'Foundations/Color/Semantic',
      focus: 'Theme-aware background, text, and border roles',
    },
    {
      name: 'Iconography',
      storybookTitle: 'Foundations/Iconography',
      focus: 'Glyph catalog from Foundations → Icons',
    },
    {
      name: 'Radius',
      storybookTitle: 'Foundations/Radius',
      focus: 'Corner radius scale',
    },
    {
      name: 'Spacing',
      storybookTitle: 'Foundations/Spacing',
      focus: 'Space scale for padding and gaps',
    },
    {
      name: 'Stroke & icon',
      storybookTitle: 'Foundations/Stroke & icon',
      focus: 'Border, focus stroke, and icon box sizes',
    },
    {
      name: 'Typography',
      storybookTitle: 'Foundations/Typography',
      focus: 'Families, type scale, and weights',
    },
  ]

  return catalog.map((item) =>
    makeSurface({
      area: 'Foundations',
      name: item.name,
      storybookTitle: item.storybookTitle,
      figmaHref: figmaHref(FOUNDATIONS_FILE_KEY),
      checks: [
        {
          id: 'figma-library',
          label: 'Figma library',
          status: 'Agree',
          detail: `Simple DS - Foundations · ${FOUNDATIONS_FILE_KEY}`,
        },
        {
          id: 'generated-tokens',
          label: 'Generated tokens',
          status: 'Agree',
          detail: 'Exported into src/styles/generated/tokens.css (+ JSON / TS).',
        },
        {
          id: 'published-package',
          label: 'Published package',
          status: 'Agree',
          detail: '@nuclearfessel/simple-ds-tokens',
        },
        {
          id: 'storybook-docs',
          label: 'Storybook docs',
          status: 'Agree',
          detail: item.focus,
        },
        {
          id: 'live-parity',
          label: 'Live Figma parity',
          status: 'Not checked',
          detail: 'Re-check after Foundations republish / token export.',
        },
      ],
    }),
  )
}

/** Components: contracts are the source of truth */
export function buildComponentStatus(contract: Contract): SurfaceStatus {
  const checks: StatusCheck[] = []

  if (contract.figma.source === 'code') {
    checks.push({
      id: 'figma-node',
      label: 'Figma node',
      status: 'Not mirrored',
      detail: 'Code-first / composition guide — no Components library node by design.',
    })
  } else if (contract.figma.nodeId) {
    checks.push({
      id: 'figma-node',
      label: 'Figma node',
      status: 'Agree',
      detail: `${contract.figma.fileKey} · ${contract.figma.nodeId}`,
    })
  } else {
    checks.push({
      id: 'figma-node',
      label: 'Figma node',
      status: 'Drift',
      detail: 'Figma source set but nodeId missing.',
    })
  }

  const props = contract.props ?? []
  const unbound = props.filter(
    (p) => !p.bindings?.figma?.omit && !p.bindings?.figma?.pairWith,
  )
  checks.push({
    id: 'property-names',
    label: 'Property names',
    status: unbound.length === 0 ? 'Agree' : 'Drift',
    detail:
      unbound.length === 0
        ? 'Every prop has pairWith or omit.'
        : `Unbound: ${unbound.map((p) => p.name).join(', ')}`,
  })

  const enumProps = props.filter((p) => Array.isArray(p.values) && p.values.length > 0)
  checks.push(
    enumProps.length === 0
      ? {
          id: 'options',
          label: 'Options',
          status: 'N/A',
          detail: 'No enum values on this contract.',
        }
      : {
          id: 'options',
          label: 'Options',
          status: 'Agree',
          detail: `${enumProps.length} prop(s) with contracted values.`,
        },
  )

  checks.push({
    id: 'defaults',
    label: 'Defaults',
    status: 'N/A',
    detail: 'Defaults are not recorded on contracts yet.',
  })

  checks.push({
    id: 'token-rules',
    label: 'Token rules',
    status: 'Not checked',
    detail: 'Wire to lint-tokens / check output in a later pass.',
  })

  const titleOk =
    typeof contract.storybook?.title === 'string' &&
    contract.storybook.title.startsWith('Components/')
  checks.push({
    id: 'storybook-title',
    label: 'Storybook title',
    status: titleOk ? 'Agree' : 'Drift',
    detail: contract.storybook?.title ?? '(missing)',
  })

  const figmaNodeHref =
    contract.figma.source === 'figma' && contract.figma.nodeId
      ? figmaHref(contract.figma.fileKey, contract.figma.nodeId)
      : null

  return makeSurface({
    area: 'Components',
    name: contract.name,
    storybookTitle: contract.storybook.title,
    figmaHref: figmaNodeHref,
    checks,
  })
}

export function loadContractModules(modules: Record<string, Contract>): SurfaceStatus[] {
  return Object.values(modules)
    .map(buildComponentStatus)
    .sort((a, b) => a.name.localeCompare(b.name))
}

/** Patterns: Figma Patterns page masters ↔ React modules ↔ Storybook Patterns/* */
export function buildPatternsSurfaces(): SurfaceStatus[] {
  const catalog: Array<{
    name: string
    storybookTitle: string
    storyId: string
    nodeId: string
  }> = [
    { name: 'Form Register', storybookTitle: 'Patterns/Forms', storyId: 'register', nodeId: '197:19742' },
    { name: 'Form Log In', storybookTitle: 'Patterns/Forms', storyId: 'log-in', nodeId: '197:19740' },
    {
      name: 'Form Newsletter',
      storybookTitle: 'Patterns/Forms',
      storyId: 'newsletter',
      nodeId: '197:19743',
    },
    { name: 'Form Contact', storybookTitle: 'Patterns/Forms', storyId: 'contact', nodeId: '197:19741' },
    { name: 'Form Shipping', storybookTitle: 'Patterns/Forms', storyId: 'shipping', nodeId: '197:23153' },
    {
      name: 'Form Forgot Password',
      storybookTitle: 'Patterns/Forms',
      storyId: 'forgot-password',
      nodeId: '197:19744',
    },
    { name: 'Hero Basic', storybookTitle: 'Patterns/Heroes', storyId: 'basic', nodeId: '348:15896' },
    { name: 'Hero Actions', storybookTitle: 'Patterns/Heroes', storyId: 'actions', nodeId: '348:15901' },
    {
      name: 'Hero Newsletter',
      storybookTitle: 'Patterns/Heroes',
      storyId: 'newsletter',
      nodeId: '348:15919',
    },
    { name: 'Hero Form', storybookTitle: 'Patterns/Heroes', storyId: 'form', nodeId: '348:15933' },
    { name: 'Hero Image', storybookTitle: 'Patterns/Heroes', storyId: 'image', nodeId: '348:15970' },
    {
      name: 'Page Newsletter',
      storybookTitle: 'Patterns/Pages',
      storyId: 'newsletter',
      nodeId: '348:15133',
    },
    {
      name: 'Page Accordion',
      storybookTitle: 'Patterns/Pages',
      storyId: 'accordion-faq',
      nodeId: '348:13173',
    },
    {
      name: 'Page Product',
      storybookTitle: 'Patterns/Pages',
      storyId: 'product',
      nodeId: '348:15147',
    },
    {
      name: 'Page Product Results',
      storybookTitle: 'Patterns/Pages',
      storyId: 'product-results',
      nodeId: '348:13517',
    },
    {
      name: 'Card Grid Icon',
      storybookTitle: 'Patterns/Card grids',
      storyId: 'icon',
      nodeId: '348:13221',
    },
    {
      name: 'Card Grid Image',
      storybookTitle: 'Patterns/Card grids',
      storyId: 'image',
      nodeId: '348:14431',
    },
    {
      name: 'Card Grid Content List',
      storybookTitle: 'Patterns/Card grids',
      storyId: 'content-list',
      nodeId: '348:13407',
    },
    {
      name: 'Card Grid Pricing',
      storybookTitle: 'Patterns/Card grids',
      storyId: 'pricing',
      nodeId: '348:14983',
    },
    {
      name: 'Card Grid Testimonials',
      storybookTitle: 'Patterns/Card grids',
      storyId: 'testimonials',
      nodeId: '348:13347',
    },
    {
      name: 'Card Grid Reviews',
      storybookTitle: 'Patterns/Card grids',
      storyId: 'reviews',
      nodeId: '348:15213',
    },
    {
      name: 'Panel Image Content',
      storybookTitle: 'Patterns/Panels',
      storyId: 'image-content',
      nodeId: '348:13474',
    },
    {
      name: 'Panel Image Content Reverse',
      storybookTitle: 'Patterns/Panels',
      storyId: 'image-content-reverse',
      nodeId: '348:15101',
    },
    {
      name: 'Panel Image',
      storybookTitle: 'Patterns/Panels',
      storyId: 'image',
      nodeId: '348:15098',
    },
    {
      name: 'Panel Image Double',
      storybookTitle: 'Patterns/Panels',
      storyId: 'image-double',
      nodeId: '348:13470',
    },
    { name: 'Header', storybookTitle: 'Components/Header', storyId: 'docs', nodeId: '2287:22651' },
    { name: 'Footer', storybookTitle: 'Components/Footer', storyId: 'docs', nodeId: '321:11357' },
  ]

  return catalog.map((item) =>
    makeSurface({
      area: 'Patterns',
      name: item.name,
      storybookTitle: item.storybookTitle,
      docsHref:
        item.storyId === 'docs'
          ? storyTitleToDocsHref(item.storybookTitle)
          : storyTitleToStoryHref(item.storybookTitle, item.storyId),
      figmaHref: figmaHref(COMPONENTS_FILE_KEY, item.nodeId),
      checks: [
        {
          id: 'figma-node',
          label: 'Figma node',
          status: 'Agree',
          detail: `Patterns page · ${item.nodeId}`,
        },
        {
          id: 'pattern-code',
          label: 'Pattern code',
          status: 'Agree',
          detail: 'Published master mirrored in src/patterns (or Components for Header/Footer).',
        },
        {
          id: 'storybook-story',
          label: 'Storybook story',
          status: 'Agree',
          detail: `${item.storybookTitle} · ${item.storyId}`,
        },
        {
          id: 'composition-parity',
          label: 'Composition parity',
          status: 'Not checked',
          detail: 'Patterns masters lint / adherence vs Figma in Check!.',
        },
      ],
    }),
  )
}

/** Recipes: Figma Recipes page gallery ↔ React modules ↔ Storybook Recipes/* */
export function buildRecipesSurfaces(): SurfaceStatus[] {
  const catalog: Array<{
    name: string
    storybookTitle: string
    storyId: string
    nodeId: string
  }> = [
    {
      name: 'Register',
      storybookTitle: 'Recipes/Forms/Register',
      storyId: 'register',
      nodeId: '197:19742',
    },
    { name: 'Log In', storybookTitle: 'Recipes/Forms/Log In', storyId: 'log-in', nodeId: '197:19740' },
    {
      name: 'Newsletter',
      storybookTitle: 'Recipes/Forms/Newsletter',
      storyId: 'newsletter',
      nodeId: '197:19743',
    },
    { name: 'Contact', storybookTitle: 'Recipes/Forms/Contact', storyId: 'contact', nodeId: '197:19741' },
    {
      name: 'Shipping',
      storybookTitle: 'Recipes/Forms/Shipping',
      storyId: 'shipping',
      nodeId: '197:23153',
    },
    {
      name: 'Forgot Password',
      storybookTitle: 'Recipes/Forms/Forgot Password',
      storyId: 'forgot-password',
      nodeId: '197:19744',
    },
    { name: 'Hero Basic', storybookTitle: 'Recipes/Heroes', storyId: 'basic', nodeId: '348:15896' },
    { name: 'Hero Actions', storybookTitle: 'Recipes/Heroes', storyId: 'actions', nodeId: '348:15901' },
    {
      name: 'Hero Newsletter',
      storybookTitle: 'Recipes/Heroes',
      storyId: 'newsletter',
      nodeId: '348:15919',
    },
    { name: 'Hero Form', storybookTitle: 'Recipes/Heroes', storyId: 'form', nodeId: '348:15933' },
    { name: 'Hero Image', storybookTitle: 'Recipes/Heroes', storyId: 'image', nodeId: '348:15970' },
    {
      name: 'Page Newsletter',
      storybookTitle: 'Recipes/Pages',
      storyId: 'newsletter',
      nodeId: '348:15133',
    },
    {
      name: 'Page Accordion',
      storybookTitle: 'Recipes/Pages',
      storyId: 'accordion-faq',
      nodeId: '348:13173',
    },
    {
      name: 'Page Product',
      storybookTitle: 'Recipes/Pages',
      storyId: 'product',
      nodeId: '348:15147',
    },
    {
      name: 'Page Product Results',
      storybookTitle: 'Recipes/Pages',
      storyId: 'product-results',
      nodeId: '348:13517',
    },
    {
      name: 'Card Grid Icon',
      storybookTitle: 'Recipes/Card grids',
      storyId: 'icon',
      nodeId: '348:13221',
    },
    {
      name: 'Card Grid Image',
      storybookTitle: 'Recipes/Card grids',
      storyId: 'image',
      nodeId: '348:14431',
    },
    {
      name: 'Card Grid Content List',
      storybookTitle: 'Recipes/Card grids',
      storyId: 'content-list',
      nodeId: '348:13407',
    },
    {
      name: 'Card Grid Pricing',
      storybookTitle: 'Recipes/Card grids',
      storyId: 'pricing',
      nodeId: '348:14983',
    },
    {
      name: 'Card Grid Testimonials',
      storybookTitle: 'Recipes/Card grids',
      storyId: 'testimonials',
      nodeId: '348:13347',
    },
    {
      name: 'Card Grid Reviews',
      storybookTitle: 'Recipes/Card grids',
      storyId: 'reviews',
      nodeId: '348:15213',
    },
    {
      name: 'Panel Image Content',
      storybookTitle: 'Recipes/Panels',
      storyId: 'image-content',
      nodeId: '348:13474',
    },
    {
      name: 'Panel Image Content Reverse',
      storybookTitle: 'Recipes/Panels',
      storyId: 'image-content-reverse',
      nodeId: '348:15101',
    },
    {
      name: 'Panel Image',
      storybookTitle: 'Recipes/Panels',
      storyId: 'image',
      nodeId: '348:15098',
    },
    {
      name: 'Panel Image Double',
      storybookTitle: 'Recipes/Panels',
      storyId: 'image-double',
      nodeId: '348:13470',
    },
    { name: 'Header chrome', storybookTitle: 'Recipes/Chrome', storyId: 'header', nodeId: '2287:22651' },
    { name: 'Footer chrome', storybookTitle: 'Recipes/Chrome', storyId: 'footer', nodeId: '321:11357' },
  ]

  return catalog.map((item) =>
    makeSurface({
      area: 'Recipes',
      name: item.name,
      storybookTitle: item.storybookTitle,
      docsHref: storyTitleToStoryHref(item.storybookTitle, item.storyId),
      figmaHref: figmaHref(COMPONENTS_FILE_KEY, item.nodeId),
      checks: [
        {
          id: 'figma-node',
          label: 'Figma node',
          status: 'Agree',
          detail: `Recipes page · ${item.nodeId}`,
        },
        {
          id: 'pattern-code',
          label: 'Pattern code',
          status: 'Agree',
          detail: 'Composed from contracted components in src/patterns.',
        },
        {
          id: 'storybook-story',
          label: 'Storybook story',
          status: 'Agree',
          detail: `${item.storybookTitle} · ${item.storyId}`,
        },
        {
          id: 'composition-parity',
          label: 'Composition parity',
          status: 'Not checked',
          detail: 'Recipes page lint / adherence vs Figma in Check!.',
        },
      ],
    }),
  )
}

/** Guidelines: shared rules that keep design and code aligned */
export function buildGuidelinesSurfaces(): SurfaceStatus[] {
  const catalog: Array<{ name: string; storybookTitle: string; focus: string }> = [
    {
      name: 'Naming',
      storybookTitle: 'Guidelines/Naming',
      focus: 'Same names in Figma and code',
    },
    {
      name: 'Spacing and rhythm',
      storybookTitle: 'Guidelines/Spacing and rhythm',
      focus: 'Parents own spacing between children',
    },
    {
      name: 'Writing style',
      storybookTitle: 'Guidelines/Writing style',
      focus: 'Shared voice for labels and docs',
    },
    {
      name: 'Composition',
      storybookTitle: 'Guidelines/Composition',
      focus: 'How pieces nest without new chrome',
    },
  ]

  return catalog.map((item) =>
    makeSurface({
      area: 'Guidelines',
      name: item.name,
      storybookTitle: item.storybookTitle,
      figmaHref: null,
      checks: [
        {
          id: 'storybook-docs',
          label: 'Storybook docs',
          status: 'Agree',
          detail: item.focus,
        },
        {
          id: 'figma-artifact',
          label: 'Figma artifact',
          status: 'N/A',
          detail: 'Guidelines live as system rules, not library components.',
        },
        {
          id: 'design-code-intent',
          label: 'Design ↔ code intent',
          status: 'Agree',
          detail: 'Rules apply equally when authoring Figma or React.',
        },
      ],
    }),
  )
}

export type StatusSnapshotOverride = {
  area: SystemArea
  name: string
  checkId: string
  status: StatusTag
  detail?: string
}

export type SystemStatusSnapshot = {
  generatedAt: string
  lanes?: Record<string, string>
  overrides: StatusSnapshotOverride[]
}

export function applyStatusSnapshot(
  rows: SurfaceStatus[],
  snapshot: SystemStatusSnapshot | null | undefined,
): SurfaceStatus[] {
  if (!snapshot?.overrides?.length) return rows

  const byKey = new Map<string, StatusSnapshotOverride>()
  for (const item of snapshot.overrides) {
    byKey.set(`${item.area}::${item.name}::${item.checkId}`, item)
  }

  return rows.map((row) => {
    const checks = row.checks.map((check) => {
      const hit = byKey.get(`${row.area}::${row.name}::${check.id}`)
      if (!hit) return check
      return {
        ...check,
        status: hit.status,
        detail: hit.detail ?? check.detail,
      }
    })
    return {
      ...row,
      checks,
      agrees: surfaceAgrees(checks),
    }
  })
}

export function buildSystemStatus(
  contractModules: Record<string, Contract>,
  snapshot?: SystemStatusSnapshot | null,
): SurfaceStatus[] {
  const rows = [
    ...buildFoundationsSurfaces(),
    ...loadContractModules(contractModules),
    ...buildPatternsSurfaces(),
    ...buildRecipesSurfaces(),
    ...buildGuidelinesSurfaces(),
  ]
  return applyStatusSnapshot(rows, snapshot)
}

export function summarizeStatuses(rows: SurfaceStatus[]): DesignSystemStatusSummary {
  const byArea = Object.fromEntries(
    SYSTEM_AREA_ORDER.map((area) => [area, { total: 0, agreeCount: 0 }]),
  ) as DesignSystemStatusSummary['byArea']

  let agreeCount = 0
  let notMirroredCount = 0
  let driftCount = 0
  let notCheckedCount = 0

  for (const row of rows) {
    byArea[row.area].total += 1
    if (row.agrees) {
      agreeCount += 1
      byArea[row.area].agreeCount += 1
    }
    const statuses = new Set(row.checks.map((c) => c.status))
    if (statuses.has('Not mirrored')) notMirroredCount += 1
    if (statuses.has('Drift')) driftCount += 1
    if (statuses.has('Not checked')) notCheckedCount += 1
  }

  return {
    total: rows.length,
    agreeCount,
    notMirroredCount,
    driftCount,
    notCheckedCount,
    byArea,
  }
}

export const STATUS_TAG_LEGEND: { tag: StatusTag; meaning: string }[] = [
  {
    tag: 'Agree',
    meaning: 'Design and code surfaces match for this check (contract, tokens, or pattern).',
  },
  {
    tag: 'Drift',
    meaning: 'Figma, tokens, React, and/or Storybook disagree — fix toward the system source of truth.',
  },
  {
    tag: 'N/A',
    meaning: 'Check does not apply to this surface.',
  },
  {
    tag: 'Not mirrored',
    meaning: 'Intentionally absent on one side (for example code-first or docs-only rules).',
  },
  {
    tag: 'Not checked',
    meaning: 'No automated or recorded result yet — usually a live Figma parity or lint lane.',
  },
]

export const AREA_BLURBS: Record<SystemArea, string> = {
  Foundations:
    'Figma Foundations library → generated tokens → Storybook → @nuclearfessel/simple-ds-tokens.',
  Components:
    'Contracts under src/contracts/ bind Figma Components, React, and Storybook props.',
  Patterns:
    'Patterns page published masters — Figma node, pattern code, Storybook Patterns/* (Header/Footer via Components).',
  Recipes:
    'Recipes page gallery (former Forms + Sections) — instance demos, pattern code, Storybook Recipes/*.',
  Guidelines:
    'Shared rules that keep naming, space, writing, and composition aligned in design and code.',
}
