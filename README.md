# Day Board in React

Day Board rebuilt in React with Vite: seven components, the state in one place, data down as props and changes back up, saved in the browser.

**Built for:** Workora Web Development, Task 7 (React Single-Page App)

**See it live:** PASTE YOUR LIVE ADDRESS HERE

![Day Board in React in a browser](screenshot.png)

## What it does

- Seven components: App, Header, TaskForm, FilterBar, TaskList, TaskItem and Summary
- The tasks and the filter kept as state in App with useState, and passed down as props
- A form whose box React controls, with a clear message for an empty task
- Tick off and delete tasks, filter them by All, Active and Done, and clear the done ones
- Tasks saved in localStorage by a useEffect, and read back once when the app starts
- Built with Vite, and deployed on Netlify or Vercel

## How the components fit together

```
App            keeps the tasks and the filter (useState), saves the tasks (useEffect)
  Header       the name of the board
  TaskForm     the box that adds a task; keeps its own words and message
  FilterBar    All, Active and Done
  TaskList     the tasks the filter lets through
    TaskItem   one task: tick it off or delete it
  Summary      how many are left, and Clear done
```

WRITE TWO OR THREE SENTENCES IN YOUR OWN WORDS: WHICH COMPONENT KEEPS WHICH STATE, WHAT EACH ONE GETS AS PROPS, AND HOW A CLICK IN TASKITEM REACHES APP.

## Running it locally

You need Node.js 20.19 or newer.

1. In this folder, run `npm install` once: it fetches React and Vite into node_modules.
2. Run `npm run dev` and open the address it prints (http://localhost:5173).
3. Run the checks: `node check.mjs`.
4. Build the site to publish: `npm run build` writes it to dist/, and `npm run preview` shows that build at http://localhost:4173.

## How I checked it

- `node check.mjs` runs the checks that came with the task.
- WRITE ONE OR TWO LINES ON WHAT ELSE YOU TESTED BY HAND.

## What this project taught me

WRITE TWO OR THREE SENTENCES IN YOUR OWN WORDS: WHAT WAS NEW, WHAT WAS HARD, WHAT YOU WOULD DO NEXT.
