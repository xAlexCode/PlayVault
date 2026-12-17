# PlayVault

PlayVault is a game library where users can keep track of games they want to play, are currently playing, have completed, or have dropped.

My goal grade is **G** for this assignment.

**Users can**:

- View all games in a list
- Open a game's details page
- View game ratings and personal notes
- Add new games
- Edit existing games
- Delete games
- Filter games by status

[Live länk Vercel](https://play-vault-five.vercel.app)

## Technologies

- **React** and **TypeScript** via **Vite**
- **CSS**: styling
- **ESLint**: code quality
- **Playwright**: E2E tests
- **Vitest**: unit and integration tests
- **Git and GitHub**, deployed on **Vercel**

## Getting started

```bash
git clone [https://github.com/xAlexCode/PlayVault]
cd playvault
npm install
npm run dev
```

## Testing

| Command                    | What it runs                                        |
| -------------------------- | --------------------------------------------------- |
| `npm test`                 | All unit and integration tests (Vitest, watch mode) |
| `npx vitest run`           | All unit and integration tests once                 |
| `npx playwright test`      | All E2E tests (Playwright)                          |
| `npx playwright test --ui` | E2E tests in Playwright's UI mode                   |

Before running the E2E tests for the first time, install the browsers with `npx playwright install`.

# Assignment 1: E2E tests (PlayWright)

## Tests

| File                   | Flow                | What is tested                                        |
| ---------------------- | ------------------- | ----------------------------------------------------- |
| `add-game.spec.ts`     | Add game            | A new game is saved and shown in the list             |
| `add-game.spec.ts`     | Add game (negative) | A game cannot be saved without a title                |
| `filter-games.spec.ts` | Filter              | Filtering by status updates the URL and active button |
| `view-game.spec.ts`    | View game           | Detail page shows a readable status                   |
| `edit-game.spec.ts`    | Edit game           | A changed rating is saved and shown                   |

## Bug found by a test

`view-game.spec.ts` failed because the detail page showed the raw API value `completed` instead of `Completed`. Fixed by adding `statusLabels` that maps API values to readable labels.

## Quality assurance

- **ESLint** – catches code errors and keeps the code consistent
- **GitHub Actions** – runs ESLint and all tests on every pull request to `main`

## Use of AI in this part off assignment

I used Claude in two ways:

- **Finding a bug:** Claude reviewed the code and pointed out that the status was shown as the raw API value (`completed`) instead of a readable label. Claude also suggested the fix: a `statusLabels` object that maps API values to readable labels.
- **Generating a test:** Claude wrote the test for the "View game" flow. It passed even though the bug existed, because `getByText` is case-insensitive by default. I added `{ exact: true }` so the test actually catches the bug.

A green test doesn't always test what you think it does.

# Asignment 2: Unit and intergration tests (Vitest)

## Refactoring for testability

To test the logic without rendering components, I extracted it into plain functions in `src/utils/games.ts`:

- `buildGamesUrl` – builds the API URL, with or without a status filter (moved from `GamePage`)
- `isTitleValid` – validates the title before a game is saved (used by `GameForm`)
- `getGames` – fetches games from the API (moved from `GamePage`)

The app works the same. I ran the E2E tests after each refactor to make sure nothing broke.

## Tests

The tests are in `src/__test__/utils/`

| Test file          | Type        | What is tested                                                  | What is mocked                              |
| ------------------ | ----------- | --------------------------------------------------------------- | ------------------------------------------- |
| `games.test.ts`    | Unit        | `isTitleValid` with a normal title                              | Nothing                                     |
| `games.test.ts`    | Unit        | `isTitleValid` with an empty title (edge case)                  | Nothing                                     |
| `games.test.ts`    | Unit        | `isTitleValid` with only spaces (edge case)                     | Nothing                                     |
| `games.test.ts`    | Unit        | `isTitleValid` with spaces around the title (edge case)         | Nothing                                     |
| `games.test.ts`    | Unit        | `buildGamesUrl` without a status                                | Nothing                                     |
| `games.test.ts`    | Unit        | `buildGamesUrl` with a status filter                            | Nothing                                     |
| `getGames.test.ts` | Integration | `getGames` returns games from the API and calls the correct URL | `fetch` (vi.spyOn), `response.json` (vi.fn) |
| `getGames.test.ts` | Integration | `getGames` returns an empty list when there are no games        | `fetch` (vi.spyOn)                          |
| `getGames.test.ts` | Integration | `getGames` throws an error when the API responds with 500       | `fetch` (vi.spyOn)                          |

## Bug found by a test

- **Failing test:** `isTitleValid > returns false for a title with only spaces`
- **Cause:** `isTitleValid` used `title.length > 0`, which counts spaces. A title like `"   "` was accepted, so a user could save a game without a visible title. The HTML `required` attribute only blocks empty fields, not fields with only spaces.
- **Fix:** Changed the check to `title.trim().length > 0`, so spaces are removed before the length is checked.

**Before the fix:**
![Failing unit test](docs/screenshots/unit-tests-failing.png)

**After the fix:**
![Passing unit tests](docs/screenshots/unit-tests-passing.png)

## All unit and integration tests passing
![All tests passing](docs/screenshots/all-tests-passing.png)

## Reflection
Mocking makes the most sense when my code relies on something I can't control, like an API. Since I mocked `fetch`, the integration tests run fast and work even without internet. It also let me test things that are tricky to trigger with a real server, like a 500 error or an empty list. But mocking isn't always the right choice. If I want to know that the whole app actually works together, the E2E tests from assignment 1 are better, since they use the real API. A mock only returns what I tell it to, so if the real API changed, my tests could still pass without me noticing. My unit tests didn't need any mocking at all, since the functions don't depend on anything else.

I used Claude as a guide when it was time to move the logic out of the components and gave examples to start from. I wrote the tests step by step, ran them one at a time and made my own changes along the way.

## API
- The API is provided by the teacher: https://questlog-api.vercel.app/docs
- There is no login. Games are saved under a personal handle. The handle for this project is **`alexandrahsson`**, so the base URL is: `https://questlog-api.vercel.app/api/alexandrahsson`
- The handle is set in one place, in `config`, so it can be changed easily.

## Endpoints
| Method | URL                   | What it does             |
| ------ | --------------------- | ------------------------ |
| GET    | /games                | All games                |
| GET    | /games?status=playing | Games filtered by status |
| GET    | /games/:id            | One game                 |
| POST   | /games                | Create a new game        |
| PATCH  | /games/:id            | Update an existing game  |
| DELETE | /games/:id            | Delete a game            |

### Pages in the app
| Route           | Page                      |
| --------------- | ------------------------- |
| /               | Home                      |
| /games          | List of games with filter |
| /games/:id      | Game details              |
| /games/new      | Form to add a game        |
| /games/:id/edit | Form to edit a game       |
| \*              | 404 page                  |

## Image
- Photo by [Vicki Hamilton](https://pixabay.com/users/flutie8211-17475707/) from Pixabay

### Loading and error handling

All pages check `response.ok`, show a message when something goes wrong and show a loading indicator while data is fetched. The way it is displayed differs on purpose and the teacher confirmed that using different approaches on different pages is fine:

- **List and new game pages** show loading and errors inline, so the status filter or the form stays on screen and the user can't get stuck.
- **Detail and edit pages** use early returns, since they only show one game and `game` must exist before the page (or the pre-filled form) is rendered.