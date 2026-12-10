# COMP-3019 – Application Design and Delivery

## Pixell River Financial Employee Directory

### Student Information

- Student Name: Sania Parvej
- Institution: RRC Polytech

## Project Overview

This project is an employee directory application developed throughout the Application Design and Delivery course. The application allows users to view employees, departments and organization members. It was developed incrementally through different labs, introducing React components, state management, routing, reusable components, backend integration, authentication and server state management.

## Technologies Used

- HTML and CSS
- JavaScript
- TypeScript
- React
- Vite
- React Router
- Node.js
- Express
- Clerk Authentication
- TanStack Query
- Git and GitHub
- Vercel
- Render

## Lab 1.1 – HTML and JavaScript

In this lab, I created the initial Pixell River Financial Employee Directory using HTML, CSS and JavaScript. I implemented the application header, employee directory and footer. JavaScript was used to display employee information dynamically instead of writing all employee records directly in HTML.

This lab introduced the basic structure of the application and helped me understand how JavaScript can be used to display information on a webpage.

## Lab 1.2 – Introduction to React

In this lab, I converted the existing application into a React application using Vite and TypeScript. I separated different parts of the application into reusable components, including the header, footer and employee directory.

Using React components made the application easier to organize and maintain. TypeScript also helped identify type-related errors during development.

## Lab 2.1 – State Management

In this lab, I introduced React state management to handle employee information and form inputs. I implemented functionality for adding employees and validating user input.

The application became more interactive because changes to the employee data could be reflected in the interface without manually reloading the webpage. This lab helped me understand how React state affects component rendering.

## Lab 2.2 – React Router

In this lab, I implemented navigation using React Router. The application was separated into different pages, including the Employee Directory and Organization pages.

Users can navigate between pages without performing a complete browser reload. This lab helped me understand client-side routing and how different components can be displayed based on the current URL.

## Lab 3.1 – Hooks, Services and Repositories

In this lab, I improved the application structure by separating presentation logic, business logic and data access.

The service layer handles business rules and validation, while the repository layer handles data access. I also used reusable hooks to manage form inputs and validation.

This separation makes the application easier to maintain because each part has a specific responsibility.

## Lab 3.2 – Component Reusability

In this lab, I focused on improving component reusability and developing the Organization page. Organization information was displayed using React components, and functionality was added to manage organization members.

Reusable components and hooks helped reduce repeated code. This lab also improved my understanding of how components can share similar functionality while maintaining separate responsibilities.

## Lab 4.1 – Frontend and Backend Integration

In this lab, I integrated the React frontend with an Express backend. Employee, department and organization information could be retrieved through API requests.

The repository layer was updated to communicate with the backend instead of relying only on frontend data. The service layer continued to handle business logic and validation.

This lab helped me understand how frontend and backend applications communicate using HTTP requests and API endpoints.

## Lab 5.1 – Authentication Using Clerk

In this lab, I integrated Clerk authentication into the application. Users can sign in using the available authentication methods and sign out when they finish using the application.

Unauthenticated users can view employee and organization information but cannot add new records. Authenticated users can access the employee and organization forms.

The backend also verifies authentication tokens before accepting protected requests. This prevents unauthenticated users from bypassing frontend restrictions and directly submitting protected API requests.

This lab helped me understand the importance of authentication and implementing security on both the frontend and backend.

## Lab 5.2 – Server State Management Using TanStack Query

### 1. What change did I want to make?

I wanted to improve how the application retrieves and manages data from the backend. Previously, the Employee Directory and Organization components used useEffect and useState to fetch and store data. I replaced this approach with TanStack Query to manage server data more efficiently. I also implemented cache invalidation so that the displayed information updates after a new employee or organization member is added.

### 2. What tools did I use?

I used TanStack Query, an external library for managing server state in React applications. I installed the library using npm and configured QueryClientProvider in the main.tsx file. I used useQuery to retrieve employees, departments and organization members. I also used useQueryClient and invalidateQueries to refresh the relevant data after successful form submissions. The existing React, TypeScript, Express and Clerk functionality was retained.

### 3. How does this change affect the user experience?

This change improves the user experience by allowing previously retrieved data to be reused when navigating between pages. Employees, departments and organization members are cached and considered fresh for sixty seconds. When a user adds a new record, the relevant query is invalidated and the displayed information is refreshed without requiring a manual page reload. Loading messages and error messages also help users understand what is happening.

### 4. How does this change affect my understanding of the application?

This change helped me understand the difference between local component state and server state. Form inputs and submission status still use local state, while information retrieved from the backend is managed through TanStack Query. I also learned how multiple components can share cached data using the same query key. This approach makes the application easier to maintain because data fetching, caching and refreshing are handled through a common system.

## Application Features

- Employee directory grouped by department.
- Organization member directory.
- Employee creation with input validation.
- Organization member creation.
- Client-side navigation.
- Frontend and backend API integration.
- User authentication through Clerk.
- Protected backend requests.
- Shared server data caching.
- Automatic data refresh after successful submissions.
- Loading and error messages.

## Running the Application Locally

### Backend

Open a terminal in the backend directory.

Run:

    npm install
    npm run dev

The backend runs on port 3001 when using the local configuration.

### Frontend

Open another terminal in the frontend directory.

Run:

    npm install
    npm run dev

Open the local address displayed in the terminal.

## Environment Variables

The frontend requires the following environment variables:

    VITE_CLERK_PUBLISHABLE_KEY
    VITE_API_URL

The backend requires the appropriate Clerk authentication credentials and frontend origin configuration.

Environment files containing credentials should not be committed to GitHub.

## Deployment

The frontend application is deployed using Vercel, and the backend application is deployed using Render.

GitHub is used for version control and maintaining the source code.

## Conclusion

Throughout these labs, I developed an employee directory application from a basic HTML and JavaScript webpage into a full-stack React and Express application. Each lab introduced new concepts and improved the functionality and structure of the project. The final application includes reusable components, routing, backend communication, authentication and server state management.