Task Manager Frontend (React + Vite)

Simple React UI for interacting with the Task Manager API (Laravel 12).

Features

Login with API token

View paginated tasks

Filter by status

Create / Edit / Delete tasks

Update task status

Axios + React Router

Bootstrap UI 

Setup
npm install
npm run dev


App URL:

http://localhost:5173

API Base URL


src/services/api.js



baseURL: "http://127.0.0.1:8000/api"

Pages

/ → Login

/tasks → List + pagination + filters

/tasks/create → Add task

/tasks/edit/:id → Edit task

Dependencies

React 18

Vite

Axios

React Router

Bootstrap