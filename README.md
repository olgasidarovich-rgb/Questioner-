# Relation Survey React Application

A React application featuring a modal survey form based on the provided design.

## Features

- Modal dialog with blurred background overlay
- Radio button options for relation selection
- Conditional text input for "Other relationship" option
- Progress bar indicator
- Three action buttons: Next, Close Preview, and Restart

## Getting Started

### Installation

Install dependencies:
```bash
npm install
```

### Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build

Build for production:
```bash
npm run build
```

### Preview

Preview the production build:
```bash
npm run preview
```

## Project Structure

```
├── src/
│   ├── components/
│   │   ├── Modal.jsx       # Main modal component
│   │   └── Modal.css       # Modal styles
│   ├── App.jsx             # Main app component
│   ├── App.css             # App styles
│   ├── main.jsx            # Entry point
│   └── index.css           # Global styles
├── index.html              # HTML template
├── vite.config.js          # Vite configuration
└── package.json            # Dependencies
```

## Technologies

- React 18
- Vite
- CSS3

