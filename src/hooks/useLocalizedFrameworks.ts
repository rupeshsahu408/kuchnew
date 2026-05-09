import { useTranslation } from 'react-i18next'
import { frameworks } from '../frameworks'
import type { Framework } from '../types'

export function useLocalizedFrameworks(): Framework[] {
  const { t } = useTranslation()

  return frameworks.map((fw) => ({
    ...fw,
    name: t(`frameworks.${fw.id}.name`),
    tagline: t(`frameworks.${fw.id}.tagline`),
    description: t(`frameworks.${fw.id}.description`),
    steps: fw.steps.map((step) => ({
      ...step,
      question: t(`frameworks.${fw.id}.steps.${step.id}.question`),
      hint: t(`frameworks.${fw.id}.steps.${step.id}.hint`),
      followUp: t(`frameworks.${fw.id}.steps.${step.id}.followUp`) || undefined,
    })),
  }))
}

export function useLocalizedFramework(id: string): Framework | undefined {
  const all = useLocalizedFrameworks()
  return all.find((f) => f.id === id)
}
