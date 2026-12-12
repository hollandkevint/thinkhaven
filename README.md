# ThinkHaven

Source for the retired ThinkHaven decision-making app, a decision architecture platform for people who need to pressure-test strategic choices before they build, pitch, publish, or defend them.

The app turned a messy idea into a defensible artifact: what to build, kill, pivot, defer, or defend, and why. Before retirement, it provided adaptive sessions, memory, artifact generation, and a board of advisors with distinct worldviews. This repository is preserved for historical and technical reference.

**Status:** The hosted app was retired in November 2026. To use the method today, start with the [Method Kit quickstart](https://github.com/hollandkevint/thinkhaven-method-kit#quickstart) or run the concrete [`b2b-idea-vetting`](https://github.com/hollandkevint/thinkhaven-method-kit/blob/main/skills/b2b-idea-vetting/SKILL.md) pressure test.

## Open Method

ThinkHaven's public method layer lives in the open-source [ThinkHaven Method Kit](https://github.com/hollandkevint/thinkhaven-method-kit). Follow the kit's [Quickstart](https://github.com/hollandkevint/thinkhaven-method-kit#quickstart) or run its concrete [`b2b-idea-vetting`](https://github.com/hollandkevint/thinkhaven-method-kit/blob/main/skills/b2b-idea-vetting/SKILL.md) method. The hosted application is retired; this repository is not a live service.

## Local Development

Run commands from `apps/web/`:

```bash
npm install
npm run dev
```

Visit http://localhost:3000.

## Product Shape

- **Artifact first:** chat is the input; the work product is a shareable decision artifact.
- **Anti-sycophancy:** the system challenges assumptions instead of validating them.
- **Board of advisors:** Mary facilitates while Victoria, Casey, Elaine, Omar, and Taylor apply distinct decision lenses.
- **Former hosted execution layer:** the retired app turned open decision methods into adaptive, persistent sessions.

## Repository Structure

```text
thinkhaven/
├── apps/web/       # Next.js application
├── docs/           # Product, architecture, plans, stories, and operations docs
├── packages/       # Shared packages
└── supabase/       # Database migrations and support files
```

## Quality

Primary checks:

```bash
npm run lint
npm run test:run
npm run test:e2e
```

See `AGENTS.md` for project-specific commands, constraints, and known test status.

## Contact

Kevin Holland

kevin@kevintholland.com
