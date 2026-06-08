# Number Game

Developed for a Web Application Development course assignment.

Firebase Hosting URL:
[https://number-game-7309f.web.app](https://number-game-7309f.web.app)

## Tech Stack

- React with Vite
- Firebase Hosting
- Firebase Firestore for public results
- `localStorage` for private results, saved player name, and settings

## Firebase Configuration

The app talks directly to Firestore from the React frontend with the Firebase Web SDK. No Cloud Functions are used.

Create `.env.production` with the following format and fill in the Firebase web app config values before production build/deploy:

```env
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=number-game-7309f.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=number-game-7309f
VITE_FIREBASE_APP_ID=...
```

Firestore rules are defined in `firestore.rules`.

## Main Views

- `HomePage` - initial page with Game, Records, and Options buttons
- `GamePage` - game start page
- `GameSessionView` - active 60-second game session
- `SaveResultView` - post-game name entry and result saving
- `ResultsPage` - public/private result tables
- `SettingsPage` - language, theme, and difficulty settings

## Shared Components

- `AppHeader` - logo and app name; clicking it opens the initial page
- `PageShell` - page wrapper for theme changing (state is changed in settings)
- `PageActions` - reusable page action button group
- `AnswerOption` - reusable answer button
- `TimerProgress` - timer progress bar

## Progress Bar

The progress bar is implemented as a separate React component. It uses a fixed
red-yellow-green gradient and an opaque gray overlay that grows from right to
left as time decreases.

## Results

After 60 seconds, or after pressing End Game, the user sees the result saving view with:

- Start Game button
- correct answer count
- score
- saved/prefilled name input
- Save Results button

The name is stored in `localStorage`.

By default, **results are shared publicly and saved to Firestore**. The user can uncheck the sharing option to keep the result private in `localStorage`.
During development, I firstly implemented saving into local storage and decided to keep the functionality as an additional feature.

To complement the feature, the Results page has two tabs:

- Public - loaded from Firestore
- Private - loaded from `localStorage`

Both tabs display only the top 10 results by score. Stored public Firestore results and private local results are kept even if more than 10 exist.

## Navigation

Navigation is implemented with conditional rendering based on React state, not React Router.
