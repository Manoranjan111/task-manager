# HomelyAura Backend

[![Build Status](https://img.shields.io/badge/build-passing-brightgreen)](https://github.com/your-username/homelyaura-backend)
[![Version](https://img.shields.io/badge/version-1.0.0-blue)](https://github.com/your-username/homelyaura-backend)
[![License: ISC](https://img.shields.io/badge/License-ISC-yellow.svg)](https://opensource.org/licenses/ISC)

A robust and scalable TypeScript-based Express backend for the HomelyAura task management application. This project features secure authentication, task management with file attachments, payload encryption, and more.

---

## 📑 Table of Contents

- [Features](#-features)
- [Installation](#-installation)
- [Environment Variables](#-environment-variables)
- [File Structure](#-file-structure)
- [Usage](#-usage)
- [API Documentation](#-api-documentation)
- [Testing](#-testing)
- [Contributing](#-contributing)
- [Deployment](#-deployment)
- [Troubleshooting](#-troubleshooting)
- [License](#-license)

---

## ✨ Features

- **Authentication:** JWT-based signup, login, logout, and token refresh.
- **Task Management:** CRUD operations for tasks with support for links and file attachments.
- **File Storage:** Integrated with Cloudinary for secure file uploads.
- **Security:** AES-256 payload encryption and Zod-based schema validation.
- **Error Handling:** Centralized middleware for consistent API error responses.

---

## 🚀 Installation

### Prerequisites

- [Node.js](https://nodejs.org/) (v16.x or higher)
- [MongoDB](https://www.mongodb.com/) (Local or Atlas)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Step-by-Step Setup

1. **Clone the repository:**

   ```bash
   git clone https://github.com/your-username/homelyaura-backend.git
   cd homelyaura-backend
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Set up environment variables:**
   Copy the `.env.example` file to `.env` and fill in your details.

   ```bash
   cp .env.example .env
   ```

4. **Build the project:**
   ```bash
   npm run build
   ```

---

## 🔑 Environment Variables

The application requires several environment variables to function correctly. Create a `.env` file in the root directory based on the following template:

```env
# Server Configuration
PORT=8000 # [Required] The port on which the Express server will run. Accepted: Number (e.g., 3000, 8000).
DOMAIN=localhost # [Required] Domain name for setting cookies. Format: string (e.g., 'localhost', 'example.com').

# Database Configuration
MONGO_DB_URI=mongodb://localhost:27017/homelyaura # [Required] MongoDB connection string. Format: mongodb[+srv]://[user:pass@]host[:port]/db.

# Authentication & JWT
ACCESS_TOKEN_SECRET=your_access_token_secret # [Required] Secret key for signing JWT access tokens. Format: Random string (min 32 chars recommended).
REFRESH_TOKEN_SECRET=your_refresh_token_secret # [Required] Secret key for signing JWT refresh tokens. Format: Random string (min 32 chars recommended).
ACCESS_TOKEN_EXPIRY=15m # [Required] Expiry time for access tokens. Format: Zeit/ms string (e.g., '15m', '1h', '1d').
REFRESH_TOKEN_EXPIRY=7d # [Required] Expiry time for refresh tokens. Format: Zeit/ms string (e.g., '7d', '30d').

# Security
PAYLOAD_ENCRYPTION_KEY=your_payload_encryption_key # [Required] Secret key for AES payload encryption (CryptoJS). Format: 32-character hex or strong string.

# Cloudinary Configuration (For File Uploads)
CLOUDINARY_CLOUD_NAME=your_cloud_name # [Required] Cloudinary cloud name from dashboard. Format: string.
CLOUDINARY_API_KEY=your_api_key # [Required] Cloudinary API key. Format: 15-digit number string.
CLOUDINARY_API_SECRET=your_api_secret # [Required] Cloudinary API secret. Format: string.

# Email Service (Optional - Resend)
RESEND_API_KEY=re_your_resend_api_key # [Optional] API key for Resend email service. Format: starts with 're_'.
```

---

## 📁 File Structure

<details>
<summary>View Complete Project Tree</summary>

```text
backend/
├── src/
│   ├── controller/      # Request handlers for routes
│   │   ├── auth.ts      # Authentication logic
│   │   └── task.ts      # Task management logic
│   ├── dbconfig/        # Database connection setup
│   │   └── index.ts
│   ├── entity/          # Zod validation schemas
│   │   ├── auth.ts
│   │   └── task.ts
│   ├── middlewares/     # Custom Express middlewares
│   │   ├── auth.ts      # JWT verification
│   │   ├── error-handler.ts # Global error handling
│   │   ├── multer.ts    # File upload handling
│   │   └── valid-schema.ts # Request body validation
│   ├── models/          # Mongoose database models
│   │   ├── task.ts
│   │   └── user.ts
│   ├── routes/          # API route definitions
│   │   ├── auth.ts
│   │   └── task.ts
│   ├── utils/           # Helper functions & services
│   │   ├── api-error.ts    # Custom error class
│   │   ├── api-response.ts # Unified response format
│   │   ├── cloudinary.ts   # Cloudinary integration
│   │   ├── encrypt-payload.ts # AES encryption logic
│   │   └── resend.ts       # Email service (Resend)
│   └── index.ts         # Application entry point
├── dist/                # Compiled JavaScript output
├── public/              # Static files & temporary uploads
├── .env.example         # Sample environment file
├── package.json         # Project metadata & dependencies
└── tsconfig.json        # TypeScript configuration
```

</details>

---

## 💻 Usage

### Development Mode

Runs the TypeScript compiler in watch mode and reloads the server on changes.

```bash
npm run dev
```

### Build for Production

Compiles TypeScript into JavaScript in the `dist/` directory.

```bash
npm run build
```

### Production Mode

Starts the server using the compiled JavaScript files.

```bash
npm run start
```

### Staging Mode

For staging environments, ensure `NODE_ENV` is set to `staging` in your environment variables.

```bash
NODE_ENV=staging npm run start
```

---

## 🔌 API Documentation

All API endpoints are prefixed with `/api/v1`.

<details>
<summary><b>Authentication Endpoints</b></summary>

| Endpoint              | Method | Description                    | Auth Required |
| :-------------------- | :----- | :----------------------------- | :-----------: |
| `/auth/signup`        | `POST` | Register a new user            |      No       |
| `/auth/login`         | `POST` | Authenticate user & get tokens |      No       |
| `/auth/logout`        | `GET`  | Clear user session             |      Yes      |
| `/auth/refresh-token` | `GET`  | Refresh access token           |      No       |

#### Example: Signup

**Request:** `POST /api/v1/auth/signup`

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "StrongPassword123"
}
```

**Response:** `201 Created`

```json
{
  "success": true,
  "message": "User registered successfully",
  "data": { ... }
}
```

</details>

<details>
<summary><b>Task Endpoints</b></summary>

| Endpoint             | Method | Description                             | Auth Required |
| :------------------- | :----- | :-------------------------------------- | :-----------: |
| `/task`              | `GET`  | Get all tasks for user                  |      Yes      |
| `/task`              | `POST` | Create a new task (multipart/form-data) |      Yes      |
| `/task/:taskId`      | `GET`  | Get task details                        |      Yes      |
| `/task/delete-tasks` | `POST` | Delete multiple tasks                   |      Yes      |

#### Example: Create Task

**Request:** `POST /api/v1/task` (FormData)

- `title`: "Complete Project Documentation"
- `description`: "Write README and .env.example"
- `attachments`: [File]
</details>

---

## 🧪 Testing

_Note: Automated tests are currently being implemented._

### Running Tests

Once implemented, you can run tests using:

```bash
npm test
```

- **Unit Tests:** `npm run test:unit`
- **Integration Tests:** `npm run test:integration`

---

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork the project.**
2. **Create a Feature Branch:** `git checkout -b feature/AmazingFeature`
3. **Commit your changes:** Use [Conventional Commits](https://www.conventionalcommits.org/) (e.g., `feat: add task filtering`).
4. **Push to the Branch:** `git push origin feature/AmazingFeature`
5. **Open a Pull Request.**

### Branch Naming Convention

- `feat/` for new features
- `fix/` for bug fixes
- `docs/` for documentation updates
- `refactor/` for code refactoring

---

## 🚢 Deployment

### Docker

1. Build the image: `docker build -t homelyaura-backend .`
2. Run the container: `docker run -p 8000:8000 --env-file .env homelyaura-backend`

### Common Platforms

- **AWS:** Deploy using Elastic Beanstalk or EC2 with PM2.
- **Heroku:** Connect your repository and add environment variables in the dashboard.
- **Vercel:** Use the Node.js runtime configuration.

---

## 🛠 Troubleshooting

| Issue                     | Solution                                                                               |
| :------------------------ | :------------------------------------------------------------------------------------- |
| MongoDB Connection Failed | Check if your IP is whitelisted in MongoDB Atlas or if the local service is running.   |
| JWT Verification Error    | Ensure `ACCESS_TOKEN_SECRET` matches in both `.env` and the issuer.                    |
| Payload Decryption Error  | Verify that the `PAYLOAD_ENCRYPTION_KEY` is exactly the same on the client and server. |

---

## 📄 License

This project is licensed under the [ISC License](LICENSE).
