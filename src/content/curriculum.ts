import { CURRICULUM_PHASE_1 } from './curriculumPhase1'
import { CURRICULUM_PHASE_2 } from './curriculumPhase2'
import { CURRICULUM_PHASE_3 } from './curriculumPhase3'
import { CURRICULUM_PHASE_4 } from './curriculumPhase4'
import { CURRICULUM_PHASE_5 } from './curriculumPhase5'
import { CurriculumStage } from './types'

export const CURRICULUM_STAGES: CurriculumStage[] = [
  ...CURRICULUM_PHASE_1,
  ...CURRICULUM_PHASE_2,
  ...CURRICULUM_PHASE_3,
  ...CURRICULUM_PHASE_4,
  ...CURRICULUM_PHASE_5,
]

export interface PhaseGroup {
  phaseNumber: 1 | 2 | 3 | 4 | 5
  phaseTitle: string
  stages: CurriculumStage[]
}

export const CURRICULUM_PHASES: PhaseGroup[] = [1, 2, 3, 4, 5].map((num) => {
  const stages = CURRICULUM_STAGES.filter((s) => s.phaseNumber === num)
  return {
    phaseNumber: num as 1 | 2 | 3 | 4 | 5,
    phaseTitle: stages[0]?.phaseTitle ?? `Фаза ${num}`,
    stages,
  }
})
