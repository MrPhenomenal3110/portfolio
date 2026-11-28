import { useState } from 'react'
import { render, screen } from '@testing-library/react'
import { createAgent } from '@ui-sdk/react/agent'
import { expect, test } from 'vitest'
import type { FilterOption } from './WritingFilter'
import { WritingFilter } from './WritingFilter'

type Kind = 'all' | 'essay' | 'opinion' | 'note'

const options: Array<FilterOption<Kind>> = [
  { value: 'all', label: 'All' },
  { value: 'essay', label: 'Essays' },
  { value: 'opinion', label: 'Opinions' },
  { value: 'note', label: 'Notes' },
]

function Harness() {
  const [kind, setKind] = useState<Kind>('all')
  return (
    <>
      <WritingFilter value={kind} options={options} onChange={setKind} />
      <output>{kind}</output>
    </>
  )
}

test('an agent can find the writing filter and switch it to essays', async () => {
  const agent = createAgent()
  render(<Harness />)

  const components = agent
    .snapshot()
    .filter((entry) => !entry.offPage && entry.component !== 'more')
  for (const entry of components) {
    expect(
      entry.label,
      `${entry.component} ${entry.ref} has no name`,
    ).toBeTruthy()
  }
  expect(components.map((entry) => entry.label)).toContain('Filter by type')

  const result = await agent.act({
    steps: [{ ref: 'Filter by type', action: 'setValue', args: ['Essays'] }],
  })
  expect(result.ok, result.error?.message).toBe(true)
  expect(screen.getByRole('status').textContent).toBe('essay')
})
