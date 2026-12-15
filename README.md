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

## E2E tests (playwright)

### Run the tests

```bash
npx playwright install    # first time only
npx playwright test       # run all tests
npx playwright test --ui  # run in UI mode
```

### Tests
| File | Flow | What is tested |
|---|---|---|
| `add-game.spec.ts` | Add game | A new game is saved and shown in the list |
| `add-game.spec.ts` | Add game (negative) | A game cannot be saved without a title |
| `filter-games.spec.ts` | Filter | Filtering by status updates the URL and active button |
| `view-game.spec.ts` | View game | Detail page shows a readable status |
| `edit-game.spec.ts` | Edit game | A changed rating is saved and shown |

### Bug found by a test
`view-game.spec.ts` failed because the detail page showed the raw API value `completed` instead of `Completed`. Fixed by adding `statusLabels` that maps API values to readable labels.

### Quality assurance
- **ESLint** – catches code errors and keeps the code consistent
- **GitHub Actions** – runs ESLint and all tests on every pull request to `main`

### Use of AI in this part off assignment
I used Claude in two ways:
- **Finding a bug:** Claude reviewed the code and pointed out that the status was shown as the raw API value (`completed`) instead of a readable label. Claude also suggested the fix: a `statusLabels` object that maps API values to readable labels.
- **Generating a test:** Claude wrote the test for the "View game" flow. It passed even though the bug existed, because `getByText` is case-insensitive by default. I added `{ exact: true }` so the test actually catches the bug.

A green test doesn't always test what you think it does.

# Continuing the description of PlayVault

## Technologies
- **React** and **TypeScript** via **Vite**
- **CSS**: styling
- **ESLint**: codequality
- **Git och GitHub**, deployed on **Vercel**

## Getting started

```bash
git clone [https://github.com/xAlexCode/PlayVault]
cd playvault
npm install
npm run dev
```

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

| Route              | Page                         |
| ------------------ | ---------------------------- |
| /                  | Home                         |
| /games             | List of games with filter    |
| /games/:id         | Game details                 |
| /games/new         | Form to add a game           |
| /games/:id/edit    | Form to edit a game          |
| *                  | 404 page                     |


## Image
- Photo by [Vicki Hamilton](https://pixabay.com/users/flutie8211-17475707/) from Pixabay

### Loading and error handling

All pages check `response.ok`, show a message when something goes wrong and show a loading indicator while data is fetched. The way it is displayed differs on purpose and the teacher confirmed that using different approaches on different pages is fine:

- **List and new game pages** show loading and errors inline, so the status filter or the form stays on screen and the user can't get stuck.
- **Detail and edit pages** use early returns, since they only show one game and `game` must exist before the page (or the pre-filled form) is rendered.