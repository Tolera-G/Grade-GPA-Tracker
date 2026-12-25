# Grade and GPA Tracker

A small web app that lists courses with credits and scores, lets you search, filter and sort them, and calculates a credit-weighted GPA.
**Live demo:** [https://tolera-g.github.io/Grade-GPA-Tracker/](https://tolera-g.github.io/Grade-GPA-Tracker/)

![Screenshot](assets/screenshot.png)

## Features

- Shows a list of courses (name, credits, score)
- Live search as you type
- "Passing only" filter (score of 50 or more)
- Sort by highest or lowest score
- Weighted GPA and total credits
- Handles missing fields and an empty list without errors
- Export the course data as JSON

## Technologies

HTML, CSS and vanilla JavaScript (arrays, objects, map/filter/reduce/sort, destructuring, spread, optional chaining, `??`, JSON).

## How to run

1. Clone the repository.
2. Open `index.html` in a browser (or use VS Code Live Server).

## What I learned

- Modelling data as an array of objects and rendering the screen from it
- Using map, filter and reduce to search, filter and calculate
- Copying instead of mutating data (spread) so the original stays unchanged
- Handling missing data safely with `??`
- [add one thing in your own words]