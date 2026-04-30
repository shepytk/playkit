import type { ChildProfile, GameRoundResult, GameSession, SkillProgress } from "./models.js";

export interface DataStore {
  saveChildProfile(profile: ChildProfile): void;
  getChildProfile(id: string): ChildProfile | undefined;

  saveSession(session: GameSession): void;
  getSession(id: string): GameSession | undefined;

  saveRoundResult(result: GameRoundResult): void;
  listRoundResultsBySession(sessionId: string): GameRoundResult[];

  saveSkillProgress(progress: SkillProgress): void;
  listSkillProgressByChild(childProfileId: string): SkillProgress[];
}

export class InMemoryDataStore implements DataStore {
  private readonly profiles = new Map<string, ChildProfile>();
  private readonly sessions = new Map<string, GameSession>();
  private readonly roundResults = new Map<string, GameRoundResult[]>();
  private readonly skillProgress = new Map<string, SkillProgress[]>();

  saveChildProfile(profile: ChildProfile): void {
    this.profiles.set(profile.id, profile);
  }

  getChildProfile(id: string): ChildProfile | undefined {
    return this.profiles.get(id);
  }

  saveSession(session: GameSession): void {
    this.sessions.set(session.id, session);
  }

  getSession(id: string): GameSession | undefined {
    return this.sessions.get(id);
  }

  saveRoundResult(result: GameRoundResult): void {
    const current = this.roundResults.get(result.sessionId) ?? [];
    this.roundResults.set(result.sessionId, [...current, result]);
  }

  listRoundResultsBySession(sessionId: string): GameRoundResult[] {
    return this.roundResults.get(sessionId) ?? [];
  }

  saveSkillProgress(progress: SkillProgress): void {
    const current = this.skillProgress.get(progress.childProfileId) ?? [];
    const withoutSameSkill = current.filter((item) => item.skillId !== progress.skillId);
    this.skillProgress.set(progress.childProfileId, [...withoutSameSkill, progress]);
  }

  listSkillProgressByChild(childProfileId: string): SkillProgress[] {
    return this.skillProgress.get(childProfileId) ?? [];
  }
}
