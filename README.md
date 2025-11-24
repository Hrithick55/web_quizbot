# Quizbot — Web Basics Quiz

A small, accessible, and responsive browser quiz app that tests basic web development knowledge (HTML, CSS, JavaScript). Built with plain HTML, CSS and vanilla JavaScript — no build tools required. Ideal for beginners who want a lightweight, easily-customizable quiz UI.

---

## Demo

Open `index.html` in a browser to try the quiz locally.

---

## Features

* 15 pre-defined questions about web basics
* Typing animation before each question
* Progress bar and percentage indicator
* Immediate feedback for correct / wrong answers
* Keyboard support: `1–4` or `A–D` to choose answers
* Restart button to reshuffle and retake the quiz
* Accessible attributes (ARIA) and simple animations
* Responsive layout for mobile and desktop

---


## Tech Stack

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=fff&style=for-the-badge)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=fff&style=for-the-badge)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=000&style=for-the-badge)


---

## Project Structure

```
Quizbot/
├─ index.html
├─ style.css
├─ script.js
└─ README.md
```
---


## How It Works (Quick)

* Questions are defined in `script.js` as the `QUESTIONS` array.
* When the quiz starts (or when you press **Restart**), `QUESTIONS` are shuffled and the UI is populated.
* For each question:

  * A brief typing animation is shown.
  * Options are rendered as buttons.
  * Clicking an option or pressing the keyboard shortcut disables other buttons and shows feedback.
  * After a short delay, the next question appears (or the result screen if finished).
* Final score is shown with a “Restart” option.

---

