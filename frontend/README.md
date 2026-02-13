# 🏠 HomelyAura Frontend

[![React](https://img.shields.io/badge/React-19.0.0-61DAFB?logo=react&logoColor=white)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-7.0.0-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

HomelyAura is a modern, responsive task management application designed to provide a seamless user experience for organizing daily activities. Built with React 19 and Vite, it offers a fast and secure platform for managing tasks with a clean and intuitive interface.

---

## 📖 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Technology Stack](#-technology-stack)
- [File Structure](#-file-structure)
- [Getting Started](#-getting-started)
- [Configuration](#-configuration)
- [API Documentation](#-api-documentation)
- [Usage](#-usage)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [License](#-license)
- [Troubleshooting](#-troubleshooting)

---

## 🌟 Overview

HomelyAura Frontend serves as the user interface for the HomelyAura ecosystem. It focuses on:

- **Efficiency**: Fast load times and smooth transitions powered by Vite and React 19.
- **Security**: Secure authentication flow with token-based authorization and payload decryption.
- **Usability**: Intuitive task management with a responsive design using Tailwind CSS.
- **Reliability**: Robust form validation with React Hook Form and Zod.

---

## ✨ Features

### 🔐 Authentication

- **Secure Signup**: User registration with field validation (Name, Email, Password, Phone Number).
- **Seamless Login**: Email/Password authentication with persistent sessions via cookies.
- **Token Management**: Automatic access token refresh using interceptors to ensure uninterrupted user experience.
- **Secure Logout**: Safely terminate sessions and clear client-side credentials.

### 📋 Task Management

- **Dashboard View**: Overview of all active tasks.
- **Create Tasks**: Multi-part form support for task creation, including file uploads (via `react-dropzone`).
- **Task Details**: Detailed view of individual tasks.
- **Batch Operations**: Support for deleting multiple tasks simultaneously.

### 🎨 UI/UX

- **Responsive Design**: Fully optimized for mobile, tablet, and desktop views.
- **Interactive Components**: Real-time feedback using `react-toastify` for success and error messages.
- **Loading States**: Visual indicators during data fetching and processing.

---

## 🛠 Technology Stack

### Core Frameworks

| Tool           | Version   | Description                                             |
| :------------- | :-------- | :------------------------------------------------------ |
| **React**      | `^19.2.0` | UI library for building component-based interfaces.     |
| **Vite**       | `^7.3.1`  | Next-generation frontend tooling for fast builds.       |
| **TypeScript** | `~5.9.3`  | Type-safe JavaScript for improved developer experience. |

### State & Routing

- **React Router DOM** (`^7.13.0`): Declarative routing for single-page applications.
- **React Hook Form** (`^7.71.1`): Performant, flexible, and extensible forms.
- **Zod** (`^4.3.6`): TypeScript-first schema declaration and validation.

### Styling & UI

- **Tailwind CSS** (`^3.4.19`): Utility-first CSS framework.
- **Lucide React** (`^0.563.0`): Beautiful & consistent icon toolkit.
- **React Toastify** (`^11.0.5`): Easy-to-use notifications.
- **React Spinners** (`^0.17.0`): Loading indicators.

### Utilities & Networking

- **Axios** (`^1.13.5`): Promise-based HTTP client for the browser.
- **CryptoJS** (`^4.2.0`): Cryptographic library for payload security.
- **JS-Cookie** (`^3.0.5`): Simple, lightweight JavaScript API for handling cookies.
- **React Dropzone** (`^15.0.0`): Simple React hook to create a HTML5-compliant drag-and-drop zone.

---

## 📁 File Structure

```text
frontend/
├── public/                 # Static assets (favicons, etc.)
├── src/
│   ├── assets/             # Images and styles
│   ├── components/         # Reusable UI components
│   │   ├── NavBar.tsx      # Navigation bar
│   │   ├── TaskCard.tsx    # Individual task card
│   │   ├── TaskForm.tsx    # Form for task creation/editing
│   │   ├── TaskList.tsx    # List container for tasks
│   │   ├── loading.tsx     # Loading state component
│   │   └── task-details.tsx # Task details view
│   ├── pages/              # Page-level components
│   │   ├── Login.tsx       # Login page
│   │   ├── Signup.tsx      # Registration page
│   │   └── Task.tsx        # Main dashboard/task page
│   ├── services/           # API and business logic
│   │   └── api.ts          # Axios instance and API calls
│   ├── utils/              # Helper functions
│   │   └── decrypt-payload.ts # Security utility for decrypting responses
│   ├── App.tsx             # Root component and routing
│   ├── main.tsx            # Entry point
│   └── index.css           # Global styles & Tailwind imports
├── .env                    # Environment variables
├── package.json            # Project dependencies and scripts
├── tailwind.config.js      # Tailwind CSS configuration
└── vite.config.ts          # Vite configuration
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/your-username/homelyaura.git
   cd homelyaura/frontend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Set up environment variables (see [Configuration](#-configuration)).

### Development

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

### Build

Generate a production build:

```bash
npm run build
```

The output will be in the `dist/` directory.

---

## ⚙️ Configuration

Create a `.env` file in the root of the `frontend` directory:

```env
# Backend API Base URL
VITE_API_URL=http://localhost:8000/api/v1

# Key used for decrypting sensitive API payloads
VITE_PAYLOAD_ENCRYPTION_KEY=your_secret_key_here
```

---

## 🔌 API Documentation

The frontend communicates with the backend via the following key endpoints:

### Authentication

- **`POST /auth/signup`**: Register a new user.
- **`POST /auth/login`**: Authenticate user and receive cookies.
- **`GET /auth/logout`**: End the current session.
- **`GET /auth/refresh-token`**: Refresh the access token using the refresh cookie.

### Tasks

- **`GET /task`**: Retrieve all tasks for the logged-in user.
- **`GET /task/:id`**: Get details of a specific task.
- **`POST /task`**: Create a new task (supports `multipart/form-data`).
- **`POST /task/delete-tasks`**: Delete a batch of tasks.

### Security

The application uses an Axios interceptor to handle `401 Unauthorized` errors by automatically attempting to refresh the session token.

---

## 💡 Usage

### Authentication Example

To log in a user, use the `login` service:

```typescript
import { login } from "./services/api";

const handleLogin = async (data) => {
  const response = await login({ email: data.email, password: data.password });
  if (response.success) {
    // Redirect to dashboard
  }
};
```

### Task Creation

Tasks are created using the `createTask` service which handles file uploads:

```typescript
import { createTask } from "./services/api";

const onSubmit = async (data) => {
  const formData = new FormData();
  formData.append("title", data.title);
  formData.append("file", data.file[0]);

  await createTask(formData);
};
```

---

## 🚢 Deployment

### Vercel / Netlify

This project is ready for deployment on platforms like Vercel or Netlify. Ensure the `VITE_API_URL` environment variable is set in the platform's dashboard.

### Manual Deployment

1. Run `npm run build`.
2. Serve the `dist/` folder using a static file server like `nginx` or `serve`.

```bash
# Example using serve
npm install -g serve
serve -s dist
```

---

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork** the repository.
2. **Create a Feature Branch**: `git checkout -b feature/AmazingFeature`.
3. **Commit Your Changes**: `git commit -m 'Add some AmazingFeature'`.
4. **Push to the Branch**: `git push origin feature/AmazingFeature`.
5. **Open a Pull Request**.

### Coding Standards

- Use functional components with hooks.
- Follow the existing folder structure.
- Ensure all new components are documented and typed with TypeScript.
- Run `npm run lint` before committing.

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

## 🔍 Troubleshooting

### Common Issues

**1. API Connection Refused**

- **Cause**: Backend server is not running or `VITE_API_URL` is incorrect.
- **Solution**: Ensure the backend is active at the specified URL in `.env`.

**2. Token Refresh Loop**

- **Cause**: Refresh token is expired or invalid.
- **Solution**: Clear cookies and log in again.

**3. Payload Decryption Error**

- **Cause**: `VITE_PAYLOAD_ENCRYPTION_KEY` does not match the backend key.
- **Solution**: Verify encryption keys are consistent across both frontend and backend.

**4. Tailwind Styles Not Applying**

- **Cause**: `postcss.config.js` or `tailwind.config.js` missing or misconfigured.
- **Solution**: Run `npm install` and ensure Tailwind plugins are correctly referenced in `vite.config.ts`.

---

Built with ❤️ by the HomelyAura Team.
