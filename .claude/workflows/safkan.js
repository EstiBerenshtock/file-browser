export const meta = {
  name: 'safkan',
  description: 'Check component names are PascalCase, then a skeptic tries to refute each finding',
  phases: [
    { title: 'Check', detail: 'find names that are not PascalCase' },
    { title: 'Verify', detail: 'a skeptic tries to refute each finding' },
  ],
}

const FINDINGS_SCHEMA = {
  type: 'object',
  properties: {
    findings: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          file: { type: 'string' },
          name: { type: 'string' },
          reason: { type: 'string' },
        },
        required: ['file', 'name', 'reason'],
      },
    },
  },
  required: ['findings'],
}

const VERDICT_SCHEMA = {
  type: 'object',
  properties: {
    refuted: { type: 'boolean' },
    explanation: { type: 'string' },
  },
  required: ['refuted', 'explanation'],
}

phase('Check')
const check = await agent(
  'Look at every component in src/components/. ' +
  'Rule: component names must be PascalCase. ' +
  'Report every name that breaks the rule.',
  { agentType: 'reviewer', schema: FINDINGS_SCHEMA, phase: 'Check' }
)
const findings = check ? check.findings : []
log(`Found ${findings.length} possible violations`)

phase('Verify')
const verified = await pipeline(findings, (f) =>
  agent(
    `You are a skeptic. Try to REFUTE this finding.\n` +
    `File: ${f.file}\nName: ${f.name}\nClaim: ${f.reason}\n` +
    `Read the file yourself. Is it really a component? Does it really break PascalCase? ` +
    `If you are not sure, say refuted = false.`,
    { agentType: 'reviewer', schema: VERDICT_SCHEMA, phase: 'Verify', label: `skeptic:${f.name}` }
  ).then((v) => ({ ...f, verdict: v }))
)

const confirmed = verified.filter((x) => x && x.verdict && !x.verdict.refuted)
const refuted = verified.filter((x) => x && x.verdict && x.verdict.refuted)
return { confirmed, refuted }