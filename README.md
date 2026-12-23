# Expense Tracker

A lightweight full-stack **Expense Tracker** web application built with **HTML, CSS, Vanilla JavaScript, Node.js (Express)**, and **Docker**. Users can record expenses, filter entries by category, monitor total spending in real time, and delete records.

## Features

- **Add Expenses:** Submit an expense title, numeric amount, and category (`Food`, `Transport`, `Utilities`, `Other`).
- **View & Delete Expenses:** View all recorded expenses in a responsive card layout and remove individual entries with one click.
- **Real-Time Total Calculation:** Automatically sums visible expenses and updates **Total Spent** whenever items are added, deleted, or filtered.
- **Instant Category Filtering:** Filter expenses by category (`All Categories`, `Food`, `Transport`, `Utilities`, `Other`) on the client side without extra API calls.
- **Dual-Layer Validation & XSS Protection:** Enforces required fields and positive amounts on both the HTML form and Express REST API, while rendering user-entered text safely with `textContent`.
- **Docker Containerization:** Packaged with an Alpine-based `Dockerfile` (`node:20-alpine`) so the application runs consistently across environments without local Node.js setup.

## Tech Stack

- **Frontend:** HTML5, CSS3 (Flexbox & pixel-based layout), Vanilla JavaScript (Fetch API)
- **Backend:** Node.js, Express (`^4.21.2`)
- **Containerization:** Docker (`node:20-alpine`)

## Project Structure

```text
├── public/
│   ├── index.html          # Main UI layout (form, summary bar, expense list)
│   ├── style.css           # Responsive styling and validation error states
│   └── app.js              # Client-side state, Fetch API requests, filtering, and DOM rendering
├── server.js               # Express static file server, REST API endpoints, and validation
├── package.json            # Project metadata, start script, and Express dependency
├── package-lock.json       # Locked dependency tree
├── Dockerfile              # Container build instructions
└── .gitignore              # Excludes node_modules from Git tracking
