# 📝 Task Manager - Full Stack Application

A comprehensive, full-stack task management application designed for efficiency and security. This project features a robust **React 19** frontend and a scalable **Node.js/Express** backend with **MongoDB**, providing a seamless experience for organizing and tracking tasks.

---

## 📂 Project Structure

The project is organized into two main directories: `frontend` and `backend`.

```text
task-manager/
├── backend/                    # Node.js & Express Backend
│   ├── src/                    # Source code (TypeScript)
│   │   ├── controller/         # API route controllers
│   │   ├── dbconfig/           # Database connection logic
│   │   ├── entity/             # Type definitions & interfaces
│   │   ├── middlewares/        # Custom Express middlewares
│   │   ├── models/             # Mongoose schemas & models
│   │   ├── routes/             # API route definitions
│   │   ├── utils/              # Helper functions & utilities
│   │   └── index.ts            # Application entry point
│   ├── .env.example            # Environment variables template
│   ├── package.json            # Backend dependencies & scripts
│   └── tsconfig.json           # TypeScript configuration
├── frontend/                   # React & Vite Frontend
│   ├── src/                    # Source code (TypeScript)
│   │   ├── assets/             # Static assets (images, icons)
│   │   ├── components/         # Reusable UI components
│   │   ├── pages/              # Main page components
│   │   ├── services/           # API integration (Axios)
│   │   ├── utils/              # Frontend helper functions
│   │   ├── App.tsx             # Root component
│   │   └── main.tsx            # Entry point
│   ├── .env.sample             # Frontend environment template
│   ├── package.json            # Frontend dependencies & scripts
│   ├── tailwind.config.js      # Tailwind CSS configuration
│   └── vite.config.ts          # Vite build configuration
├── .gitignore                  # Git exclusion rules
├── LICENSE                     # Project license information
└── README.md                   # Project documentation (this file)
```

---

## 💻 Frontend Documentation

### 🧭 Navigation Guide

To work with the frontend code, navigate to the `frontend` directory from the project root:

```bash
cd frontend
```

All UI logic, components, and styling reside within the `src/` directory.

### 🛠 Prerequisites

- **Node.js**: Version `18.x` or higher (LTS recommended)
- **npm**: Version `9.x` or higher
- **Browser**: Modern web browser (Chrome, Firefox, Edge, Safari)

### 📥 Installation

1. **Node.js**: Download and install from [nodejs.org](https://nodejs.org/).
2. **Verify Installation**:
   ```bash
   node -v
   npm -v
   ```

### ⚙️ Setup & Development

1. **Install Dependencies**:
   ```bash
   npm install
   ```
2. **Configure Environment Variables**:
   Create a `.env` file based on `.env.sample`:

   ```bash
   cp .env.sample .env
   ```

   Fill in the required values:
   - `VITE_API_URL`: The backend server URL (e.g., `http://localhost:8000/api/v1`)
   - `VITE_PAYLOAD_ENCRYPTION_KEY`: A 32-character string for AES encryption.

3. **Start Development Server**:

   ```bash
   npm run dev
   ```

   **Expected Output**:

   ```text
     VITE v7.3.1  ready in 450 ms

     ➜  Local:   http://localhost:5173/
     ➜  Network: use --host to expose
     ➜  press h + enter to show help
   ```

### 🏗 Production Build

To create an optimized production build:

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

### ❓ Troubleshooting

- **Dependency Issues**: If you encounter errors during `npm install`, try clearing the cache: `npm cache clean --force` and deleting `node_modules` and `package-lock.json` before reinstalling.
- **Environment Variables**: Ensure all variables in `.env` are correctly prefixed with `VITE_`.
- **Port Conflict**: If port 5173 is in use, Vite will automatically try another port. Check the terminal output for the correct URL.

---

## ⚙️ Backend Documentation

### 🧭 Navigation Guide

To work with the backend code, navigate to the `backend` directory from the project root:

```bash
cd backend
```

The core logic is located in the `src/` directory, organized by functionality (controllers, models, routes).

### 🛠 Environment Setup

- **Node.js**: Version `18.x` or higher.
- **Database**: MongoDB (Local instance or MongoDB Atlas).
- **Storage**: Cloudinary account for file attachments.
- **Email**: Resend API key for email services (optional).

### 📥 Dependency Installation

1. **Install Packages**:
   ```bash
   npm install
   ```

### 🗄 Database Setup

1. **Install MongoDB**: Ensure MongoDB is installed and running on your system, or use a cloud instance.
2. **Connection**: The application uses Mongoose to connect to MongoDB. Ensure your `MONGO_DB_URI` in the `.env` file is correct.
3. **Migrations**: This project uses Mongoose schemas, so no manual migrations are required. The database will be initialized upon the first server start.

### 🚀 Startup Procedures

1. **Configure Environment Variables**:
   Create a `.env` file from `.env.example`:

   ```bash
   cp .env.example .env
   ```

   Fill in the mandatory fields (Secrets, Database URI, Cloudinary credentials).

2. **Development Mode**:
   Starts the server with hot-reloading using `nodemon` and `tsc`:

   ```bash
   npm run dev
   ```

3. **Production Mode**:
   Build the TypeScript code and start the compiled JavaScript:
   ```bash
   npm run build
   npm run start
   ```

### 🛣 API Documentation Overview

The API follows RESTful principles and is versioned under `/api/v1`.

- **Auth Routes**: `/api/v1/auth` (Signup, Login, Logout, Refresh Token)
- **Task Routes**: `/api/v1/tasks` (CRUD operations, File uploads)

### 🔑 Environment Variables

| Variable                 | Description                        |
| :----------------------- | :--------------------------------- |
| `PORT`                   | Server listening port (e.g., 8000) |
| `MONGO_DB_URI`           | MongoDB connection string          |
| `ACCESS_TOKEN_SECRET`    | Secret for JWT access tokens       |
| `REFRESH_TOKEN_SECRET`   | Secret for JWT refresh tokens      |
| `PAYLOAD_ENCRYPTION_KEY` | Key for AES payload encryption     |
| `CLOUDINARY_CLOUD_NAME`  | Cloudinary cloud name              |
| `CLOUDINARY_API_KEY`     | Cloudinary API key                 |
| `CLOUDINARY_API_SECRET`  | Cloudinary API secret              |

---

## 🤝 Contribution Guidelines

1. **Fork the Repository**
2. **Create a Feature Branch**: `git checkout -b feature/your-feature-name`
3. **Commit Your Changes**: `git commit -m 'Add some feature'`
4. **Push to the Branch**: `git push origin feature/your-feature-name`
5. **Open a Pull Request**

Please ensure your code follows the existing TypeScript style and passes linting.

---

## 📜 License

This project is licensed under the **ISC License**. See the [LICENSE](file:///c:/code/test/task-manager/LICENSE) file for details.

---

## 📞 Support & Contact

For support or questions, please open an issue in the repository or contact the project maintainer.

- **Maintainer**: [Manoranjan Kumar](https://github.com/manoranjan111)
- **Project Link**: [https://github.com/manoranjan111/task-manager](https://github.com/manoranjan111/task-manager)
