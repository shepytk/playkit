# playkit

Modular, adaptive, AI-powered kids learning game platform built with TypeScript and React technologies.

## Monorepo Structure

```text
playkit/
	apps/
		tablet-app/            # React Native / Expo shell app
	packages/
		game-engine/
			memory/              # Deterministic Memory Garden engine
			puzzle/              # Puzzle engine placeholder
			story/               # Story engine placeholder
		ui/                    # Shared React UI components
		content/               # Static learning content
		ai/                    # Adaptive + safe structured AI logic
		data/                  # Core domain models
```

## Architecture Principles

- Engine-based design, not game-based design.
- AI is a decision layer, never the rendering/UI layer.
- Core gameplay logic is deterministic first.
- AI is an optional enhancement layer.
- Prefer pure functions and testable modules.

## App Folders vs Game Folders

- Create one folder in apps for each deployable app surface (for example: tablet app, web app, parent dashboard).
- Do not create one apps folder per game.
- Each game should live as a feature module inside the app (for example under src/features).
- Put reusable deterministic game logic in packages/game-engine so multiple apps can share it.
- Create a separate app folder only when you need a separate bundle, release cycle, audience, or platform target.

## Implemented First Vertical Slice

### Memory Garden Engine

- Deterministic pair generation.
- Seeded card shuffling.
- Flip and match evaluation logic.
- Round completion and results export.
- Metrics captured: accuracy, speed, mistakes, hints used.

### Data Models

- ChildProfile
- GameSession
- GameRoundResult
- SkillProgress

### AI Layer (Structured Outputs)

- Difficulty recommendation from recent performance.
- Next-game recommendation.
- Hint generation for Memory Garden.
- Safe story generation with sanitization.
- No open chat and no unstructured output interfaces.

## Packages

- packages/data
	- Shared entities and metrics interfaces.
- packages/game-engine/memory
	- Pure memory game logic and result computation.
- packages/ai
	- Adaptive rules and safe story output builders.
- packages/content
	- Static content such as memory card face sets.
- packages/ui
	- Shared React UI building blocks.
- apps/tablet-app
	- Expo React Native shell that demonstrates engine + AI integration.
	- Feature-based app modules under src/app and src/features/memory-garden.
	- Uses the shared data package in-memory store to persist progress during runtime.

## Development

Install dependencies:

```bash
npm install
```

Run tests:

```bash
npm test
```

Run type checks:

```bash
npm run typecheck
```

Start the tablet app:

```bash
npm --workspace @okg/tablet-app run start
```

## Implementation Order

1. Memory game engine
2. UI components
3. Progress tracking
4. Adaptive difficulty
5. AI layer

This repository currently implements the first production-ready base for steps 1-5 with Memory Garden as the primary complete engine.