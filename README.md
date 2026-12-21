# THE LAST SIGNAL

A two-stage, static ARG-style puzzle for GitHub Pages.

## Files
- `index.html` — both stages and page structure
- `style.css` — monochrome analog-horror visual design
- `script.js` — answer checks and reveal behavior
- `PRIVATE_SOLUTION.txt` — organizer-only answer key; **do not publish this file**

## Publish with GitHub Pages
1. Create a public GitHub repository, for example `the-last-signal`.
2. Upload `index.html`, `style.css`, and `script.js` to the repository root.
3. Do **not** upload `PRIVATE_SOLUTION.txt`.
4. Open **Settings → Pages**.
5. Under Build and deployment, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
6. Wait for the Pages URL, usually `https://USERNAME.github.io/REPOSITORY/`.
7. Put that URL in the Steam profile as the first entry point.

## Puzzle flow
- Stage 1: the visitor reverses alternating Caesar shifts (-2, -3) to recover the Telegram invite URL.
- Stage 2: after visiting Telegram, the visitor returns to the page and enters the six-letter insect name `CICADA` to reveal the Vigenère plaintext.
- Stage 2 clue: the insect in the profile image; its name has six letters.

## Important limitation
This is an atmospheric puzzle, not secure access control. The expected answers and reveal text are in `script.js`, so a technically skilled visitor or AI can inspect the source and bypass the steps. GitHub Pages is static hosting and cannot safely hide secrets. For a casual 10–15 minute puzzle, this is acceptable; do not put private information or anything sensitive in the page.
