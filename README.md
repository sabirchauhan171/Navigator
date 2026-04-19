# Employee Management System

A beginner-friendly Employee Management System built entirely with React + Vite. This project demonstrates crucial React concepts such as component architecture, state management, form handling, and event-driven updates. It uses `localStorage` for offline data persistence without the need for a backend.

## 🚀 Features

- **Add Employees**: Fully controlled form with basic validation.
- **View Employees**: A clean table layout to display the directory.
- **Update Records**: Edit existing employee data.
- **Delete Records**: Removes employees with a confirmation prompt.
- **Data Persistence**: Synced with the browser's `localStorage` meaning updates are not lost after refresh.
- **Dashboard Metrics**: Real-time summary of the total and active staff.

## 🧱 Component Architecture

The project is structured into clear, single-responsibility components:
- `App.jsx`: The main controller handling standard React State and Effects (`localStorage` syncing).
- `DashboardSummary.jsx`: Metrics component displaying dynamically updating stats.
- `EmployeeForm.jsx`: The Add/Edit form. Demonstrates controlled inputs, conditional logic for editing, and prop-passing for sumbission (`onSubmit`).
- `EmployeeList.jsx`: Renders the total directory. Uses conditional rendering to display a "No Employees Found" state.
- `EmployeeRow.jsx`: Renders the `tr` for each employee mapped out of state. It handles passing specific IDs back up to the `App.jsx` event handlers for deletion and editing.

## 📸 Screenshots

*(Replace these placeholders with your actual screenshots)*
- **Add Employee Form**: `![Add Employee Form](<path-to-screenshot>)`
- **Employee List Table**: `![Employee List Table](<path-to-screenshot>)`
- **Edit Employee Mode**: `![Edit Employee Mode](<path-to-screenshot>)`
- **Delete Confirmation**: `![Delete Confirmation](<path-to-screenshot>)`

## 🛠️ How to run the project

1. **Clone the repository:**
   ```bash
   git clone <your-repository-url>
   cd <project-folder>
   ```

2. **Install dependencies:**
   Make sure you have Node.js installed, then run:
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open in Browser:**
   The terminal will spit out a local server (usually `http://localhost:5173/`). Click it to view your project!
