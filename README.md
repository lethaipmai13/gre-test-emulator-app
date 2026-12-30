# GRE test emulator app

A browser app with timed GRE-style practice tests in verbal and quantitative reasoning.

## Run it

Open `index.html` in a browser. Nothing needs to be installed.

To host it with GitHub Pages, go to Settings, then Pages, choose "Deploy from a branch", and select the `main` branch and the root folder.

## What it does

- Runs each test as two verbal and two quantitative sections, each with its own timer
- Offers a practice mode that can be paused and resumed, and a real mode that cannot
- Gives a hint for each question
- Shows a score at the end, with a worked explanation for every question
- Keeps saved sessions and score history in the browser's local storage

## Files

- `index.html` holds the page structure
- `styles.css` holds the layout and colours
- `app.js` holds the questions, scoring, timers and saved sessions

## Credits

The questions in this version were adapted with AI assistance from [Manhattan Review Free GRE Practice Questions](https://www.manhattanreview.com/gre-practice-questions/).

GRE is a registered trademark of Educational Testing Service (ETS). This project is not affiliated with or endorsed by ETS.
