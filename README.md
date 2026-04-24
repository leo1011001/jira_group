# LocalFix - Service Marketplace

A modern, full-featured service marketplace application built with React 18 and Vite. Connect with local service providers or offer your skills to clients in your area.

## Features

### User Authentication 
- **Guest**: Browse public requests
- **Client**: Post, edit, and delete service requests
- **Provider**: Send offers to open requests
- **Admin**: Manage users and system-wide settings

### Core Functionality
- User registration and authentication
- Create, edit, and delete service requests
- Browse and filter service requests
- Send and manage offers
- Accept/reject offers (clients only)
- Admin panel for user and request management

### Technical Highlights
- Modern React 18 with hooks and context API
- React Router v6 for client-side routing
- LocalStorage persistence (no backend required)
- Beautiful glassmorphism UI design
- Fully responsive mobile-first approach
- Smooth animations and transitions
- Role-based access control

## Tech Stack

- **Frontend**: React 18, Vite
- **Routing**: React Router v6
- **Styling**: Custom CSS with CSS Modules
- **Fonts**: Space Grotesk (display), DM Sans (body)
- **State Management**: React Context API
- **Persistence**: LocalStorage

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd localfix
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Default Users

For testing purposes, the following default users are available:

- **Admin**: admin@localfix.com / admin123
- **Client**: client@localfix.com / client123
- **Provider**: provider@localfix.com / provider123

## Project Structure

```
src/
├── components/         # Reusable UI components
├── context/           # React context providers
├── pages/             # Public and auth pages
├── pages-extra/       # Protected pages (CRUD, admin)
├── utils/            # Utility functions and mock data
└── index.css         # Global styles and CSS variables
```

## Design System

The app uses a modern dark theme with glassmorphism effects:

- **Primary Colors**: Deep blues and purples
- **Accent Colors**: Indigo and violet gradient
- **Glass Effect**: Semi-transparent cards with backdrop blur
- **Animations**: Smooth transitions and hover effects
- **Typography**: Space Grotesk for headings, DM Sans for body text

## Git Workflow for Contributors

This project is designed for 3 contributors working on separate branches:

### Contributor 1: Foundation 
```bash
git checkout -b feat/components-and-auth
# Create: package.json, vite.config.js, index.html, src/*, components/*, context/*, utils/*
git add .
git commit -m "feat: add auth context, reusable components, global styles"
git push origin feat/components-and-auth
```

### Contributor 2: Auth Pages & Listing
```bash
git checkout main && git pull
git checkout -b feat/auth-pages-and-listing
# Create: src/pages/* (Login, Register, Home, Requests)
git add .
git commit -m "feat: add login/register pages and public requests listing"
git push origin feat/auth-pages-and-listing
```

### Contributor 3: Request Management & Admin
```bash
git checkout main && git pull
git checkout -b feat/requests-management-and-offers
# Create: src/pages-extra/* (Create, Detail, Admin), README.md
git add .
git commit -m "feat: add request CRUD, offer accept/reject flow, admin panel"
git push origin feat/requests-management-and-offers
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - feel free to use this project for learning or commercial purposes.

## Contributing

This project follows a clean git workflow with separate branches for each contributor. Make sure to:

1. Work only in your assigned files/folders
2. Follow the existing code style and patterns
3. Test your changes thoroughly
4. Create descriptive commit messages
5. Submit pull requests to the main branch

---

Built with ❤️ using React, Vite, and modern web technologies.
