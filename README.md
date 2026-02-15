# SMC Job Tracker

A React-based job application tracker designed to help students and job seekers organize their job search process efficiently.

## Project Summary

SMC Job Tracker is an interactive web application that allows users to track job applications with full CRUD (Create, Read, Update, Delete) functionality. The application features form validation, status filtering, and persistent data storage using localStorage.

## Key Features

- **Add Applications**: Create new job application entries with company name, position, status, and notes
- **Edit Applications**: Update existing application details
- **Delete Applications**: Remove applications with confirmation prompt
- **Filter by Status**: View applications by status (Applied, Interview, Offer, Rejected)
- **Form Validation**: Required fields with error messages
- **Data Persistence**: All data saved to localStorage and persists after page refresh
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Modern UI**: Clean black, blue, and grey color scheme

## Technologies Used

- **React** - Component-based UI library
- **React Hooks** - useState and useEffect for state management
- **JavaScript (ES6+)** - Modern JavaScript features
- **CSS3** - Custom styling with flexbox and grid
- **Vite** - Fast build tool and dev server
- **localStorage** - Browser storage for data persistence

## How to Use

### Running Locally

1. Clone the repository:
```bash
git clone https://github.com/kinghaagenmikael-cyber/smc-job-tracker.git
cd smc-job-tracker
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to http://localhost:5173/

### Using the Application

1. **Add a Job Application**: Fill out the form with company name, position, status, and optional notes
2. **Filter Applications**: Click the filter buttons to view applications by status
3. **Edit an Application**: Click Edit button on any card to modify details
4. **Delete an Application**: Click Delete button and confirm
5. **Data Persistence**: Your data is automatically saved

## Project Structure
```
smc-job-tracker/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── ApplicationForm.jsx
│   │   ├── ApplicationCard.jsx
│   │   └── ApplicationList.jsx
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── package.json
└── README.md
```

## Advanced JavaScript Concepts

- Higher-Order Functions (map, filter, find)
- Event Handling
- Form Validation
- Controlled Components
- Component Composition

## Author

Created by Mikael Kh for CS81 Final Project

## GitHub Repository

https://github.com/kinghaagenmikael-cyber/smc-job-tracker
