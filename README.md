# Day Board in React

Day Board rebuilt using React and Vite. This project demonstrates component-based development, state management, props, event handling and browser storage.

**Built for:** Workora Web Development – Task 7 (React Single-Page App)

**Live Website:** https://workora-react-single-page-app.netlify.app/

**GitHub Repository:** https://github.com/310625243246-arch/workora-react-single-page-app

![Day Board in React in a browser](screenshot.png)

## What it does

- Seven React components: App, Header, TaskForm, FilterBar, TaskList, TaskItem and Summary.
- Tasks and filter are managed centrally in App using useState and passed to child components through props.
- A controlled form for adding tasks, with validation and error messages.
- Add, complete and delete tasks.
- Filter tasks using All, Active and Done.
- Clear completed tasks.
- Tasks are saved in localStorage using useEffect and loaded when the app starts.
- Responsive single-page application built with Vite.

## How the components fit together

```text
App
 ├── Header
 ├── TaskForm
 ├── FilterBar
 ├── TaskList
 │    └── TaskItem
 └── Summary
```

### Component responsibilities

- **App:** Manages tasks and filter state using useState. Saves tasks using useEffect.
- **Header:** Displays the board heading.
- **TaskForm:** Manages its own input text and validation message.
- **FilterBar:** Displays All, Active and Done filter buttons.
- **TaskList:** Displays tasks based on the selected filter.
- **TaskItem:** Displays an individual task with checkbox and Delete button.
- **Summary:** Displays the number of remaining tasks and Clear done action.

### How state and props work

App keeps the main tasks and filter states. TaskForm manages its own input text and error message. App passes the required data and event handlers to its child components through props. When a checkbox is clicked in TaskItem, it calls the onToggle function received through props, which reaches App and updates the tasks using setTasks.

## Running it locally

You need Node.js 20.19 or newer.

1. Run `npm install` to install React and Vite.
2. Run `npm run dev` and open the local address shown in the terminal.
3. Run `node check.mjs` to execute the provided checks.
4. Run `npm run build` to create the production build in the `dist/` folder.
5. Run `npm run preview` to preview the production build.

## How I checked it

- All 27 automated checks passed using `node check.mjs`.
- Successfully created the production build using `npm run build`.
- Tested the live application by adding, completing and deleting tasks.
- Tested the All, Active and Done filters.
- Checked that tasks remain saved after refreshing the browser.

## What this project taught me

This project helped me understand React components, props, useState and useEffect. I learned how to manage state centrally, pass data between components and handle user interactions. I also learned how to build, test and deploy a React application using Vite, GitHub and Netlify.

## Technologies used

- React
- JavaScript
- Vite
- HTML
- CSS
- Git and GitHub
- Netlify
- Browser localStorage
