# CampusMart – Lecture 6 In-class Activity

This is a small Next.js App Router + TypeScript implementation of the five tasks in Lecture 6.

## Run it
1. Install Node.js.
2. Open this folder in VS Code.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open http://localhost:3000.

Run `npm run lint` to check the project.

## Included
- `useDebounce` (300 ms)
- Global saved items with Context + `useReducer`
- `/saved` page with an empty state
- React 19 newsletter form using `useActionState` and `useFormStatus`
- Persistent category filter using `useLocalStorage` and `useSyncExternalStore`

The saved-items provider follows the lecture's Context + reducer + localStorage pattern.
