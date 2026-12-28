# Wordy

Browser app for learning English words. React 19, TypeScript, React Query, Chakra UI 3, React Router 7, SCSS modules, Vite. README.md (in Ukrainian) describes the product rules; read its algorithm section before changing training behaviour.

## Commands

- `npm run dev`: dev server
- `npm run lint`, `npm run typecheck`, `npm test`: run all three before calling a change done
- `npm run lint` runs ESLint (`lint:js`) and Stylelint (`lint:css`); the pre-commit hook runs both on staged files through lint-staged
- `npx vitest run src/api/scheduler.test.ts`: one test file

## Architecture

- There is no backend. `src/api/database.ts` keeps everything in `localStorage`. Components and hooks must go through `dictionaryApi.ts` and `collectionsApi.ts`, never `readDatabase`/`writeDatabase`: these two files will later become HTTP requests.
- API functions return promises through `runInPromise` and throw `API_ERRORS` codes. User-facing text for those codes lives in `src/utils/errorMessages.ts`.
- `src/api/scheduler.ts` holds the learning algorithm as pure functions that receive `today` as an argument. Its numbers live in `src/api/constants.ts`. Cover rule changes in `scheduler.test.ts` and update README.md.
- Users already have saved data. When the shape of `Word` or `Collection` changes, upgrade old records in `database.ts` (see `upgradeWord`).
- Server state is read with `useQuery` hooks in `src/hooks` using `QUERY_KEYS`. Dictionary writes go through `useDictionaryMutation`, which invalidates the related queries.
- Build links with the helpers in `src/routes.ts`, not hand-written paths.

## Where code goes

- `src/components/Name/Name.tsx`: shared between pages. `src/pages/PageName/components/`: used by one page only.
- Next to a component: `helpers.ts`, `constants.ts`, `renders.tsx`, `Name.module.scss`.
- Import across folders with the `@/` alias.

## React performance

- When advice from the `vercel-react-best-practices` skill conflicts with the rules in `CLAUDE.md` files (for example on `memo`, `useCallback` or `useRef`), follow `CLAUDE.md`.
- This is a Vite app without a server: ignore the skill's `server-` and Next.js rules.

## UI

- Interface text is in Ukrainian and addresses the user informally ("ти").
- Use Chakra UI for buttons, fields and dialogs. Use SCSS modules for layout and unique elements.
- Take colours, radii and fonts from the CSS variables in `src/styles/global.scss`. A new colour must work in the light, dark, black and glass themes.
- Use the `from`, `until` and `hover` mixins from `src/styles/_mixins.scss` instead of raw media queries.
- When markup differs by screen size, use `useIsDesktop`.
