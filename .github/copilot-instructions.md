# Copilot Instructions for Sakon AI

Welcome to the Sakon AI codebase! This document provides guidance for AI coding agents to be productive in this project. It outlines the architecture, workflows, and conventions specific to this repository.

## Project Overview

This project is a Vite-based React application designed for mental health tracking and education. Key features include:
- **Mood Tracking**: Users can log and visualize their mood over time.
- **Psychoeducation**: Educational content to help users understand mental health.
- **Therapist Interface**: Tools for therapists to interact with user data.
- **Language Selector**: Multi-language support for accessibility.

### Key Directories and Files
- `src/`: Contains all source code.
  - `components/`: React components for various features.
    - `MoodTracker.tsx`: Handles mood tracking functionality.
    - `PsychoEducation.tsx`: Displays educational content.
    - `TherapistInterface.tsx`: Interface for therapists.
    - `LanguageSelector.tsx`: Language selection dropdown.
  - `App.tsx`: Main application component.
  - `AppRouter.tsx`: Defines application routes.
- `index.html`: Entry point for the application.
- `vite.config.ts`: Configuration for Vite.
- `tailwind.config.js`: Tailwind CSS configuration.

## Developer Workflows

### Installation
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```

### Building the Project
To create a production build:
```bash
npm run build
```

### Testing
Currently, no explicit testing framework is set up. If adding tests, ensure they align with the existing component structure.

### Debugging
Use the browser's developer tools and Vite's built-in debugging features. Start the development server and inspect components in the browser.

## Project-Specific Conventions

### Component Structure
- Components are organized in the `src/components/` directory.
- Each component should be self-contained with its logic and styles.

### Styling
- Tailwind CSS is used for styling. Refer to `tailwind.config.js` for customizations.
- Use utility classes for consistent design.

### Routing
- Routes are defined in `AppRouter.tsx`.
- Ensure new routes are added to the router and tested for navigation.

### State Management
- Local state is managed within components.
- Consider introducing a global state management library (e.g., Redux, Zustand) if the application grows.

## External Dependencies
- **Vite**: Development server and build tool.
- **Tailwind CSS**: Utility-first CSS framework.

## Examples

### Adding a New Component
1. Create a new file in `src/components/` (e.g., `NewFeature.tsx`).
2. Define the component:
   ```tsx
   import React from 'react';

   const NewFeature = () => {
       return <div>New Feature</div>;
   };

   export default NewFeature;
   ```
3. Import and use the component in `App.tsx` or another relevant file.

### Updating Styles
1. Modify the `tailwind.config.js` file for global changes.
2. Use Tailwind utility classes in components for specific styles.

---

Feel free to update this document as the project evolves. If you encounter any gaps or inconsistencies, please address them here to help future contributors.