export interface StoryScene {
  id: string;
  prompt: string;
}

export function createStoryScene(id: string, prompt: string): StoryScene {
  return {
    id,
    prompt
  };
}
