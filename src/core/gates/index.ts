import { GateSummary, SyncThesisProject } from '../../types/project';
import { runAntislopGate } from './antislopGate';
import { runMorphGate } from './morphGate';
import { runWcagGate } from './wcagGate';

export function runAllQualityGates(project: SyncThesisProject): GateSummary[] {
  return [
    runAntislopGate(project),
    runWcagGate(project),
    runMorphGate(project),
  ];
}

export { runAntislopGate, sanitizeSlopText } from './antislopGate';
export { runWcagGate } from './wcagGate';
export { runMorphGate } from './morphGate';
