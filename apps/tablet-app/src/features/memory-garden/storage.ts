import { InMemoryDataStore } from "@okg/data";

import { learnerProfile, memorySession } from "./constants.js";

const dataStore = new InMemoryDataStore();

export function bootstrapMemoryStore() {
  if (!dataStore.getChildProfile(learnerProfile.id)) {
    dataStore.saveChildProfile(learnerProfile);
  }

  if (!dataStore.getSession(memorySession.id)) {
    dataStore.saveSession(memorySession);
  }

  return {
    dataStore,
    learnerProfile,
    memorySession
  };
}
