import { useEffect } from 'react'
import { createAgent, registerTools } from '@ui-sdk/react/agent'

export function AgentBridge() {
  useEffect(() => {
    // Steps on controls marked data-agent-confirm are left to a person.
    const agent = createAgent({ allow: (step) => !step.confirm })
    return registerTools(agent, { allow: (step) => !step.confirm })
  }, [])
  return null
}
