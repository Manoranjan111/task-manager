import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Cookies from 'js-cookie';
import Task from "./pages/task";
import SignupPage from "./pages/signup";
import LoginPage from "./pages/login";

function App() {
  const [isLoggedIn] = useState(() => {
    return !!Cookies.get('refresh_token');
  });

  return (
    <Router>
      <main>
        <Routes>
          <Route
            path="/"
            element={
              isLoggedIn ? <Navigate to="/dashboard" replace /> : <LoginPage />
            }
          />
          <Route
            path="/signup"
            element={
              isLoggedIn ? <Navigate to="/dashboard" replace /> : <SignupPage />
            }
          />
          <Route
            path="/dashboard"
            element={
              isLoggedIn ? <Task /> : <Navigate to="/" replace />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </Router>
  )

}

export default App
