import { SyncThesisProject } from '../types/project';

const WORKSPACE_STORAGE_KEY = 'syncthesis_workspace_v2';

export function loadSavedProject(): SyncThesisProject | null {
  try {
    const raw = localStorage.getItem(WORKSPACE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SyncThesisProject;
    if (
      !parsed ||
      typeof parsed !== 'object' ||
      !parsed.metadata ||
      !Array.isArray(parsed.sections) ||
      !Array.isArray(parsed.slides)
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function saveProjectToStorage(project: SyncThesisProject): boolean {
  try {
    localStorage.setItem(WORKSPACE_STORAGE_KEY, JSON.stringify(project));
    return true;
  } catch {
    return false;
  }
}
