import { useState } from "react";
import Cookies from 'js-cookie';

function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return !!Cookies.get('refresh_token');
  });

  const handleLogout = async () => {
    Cookies.remove('refresh_token');
    setIsLoggedIn(false);
    window.location.href = '/';
  }

  const handleLogin = () => {
    window.location.href = '/';
  }

  return (
    <div className="flex justify-between items-center p-4 bg-white shadow">
      <h1 className="font-bold text-lg">Task Manager</h1>

      {isLoggedIn ? (
        <div className="flex items-center gap-4">
          <span>{localStorage.getItem('username')}</span>
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-3 py-1 rounded"
          >
            Logout
          </button>
        </div>
      ) : (<button
        onClick={handleLogin}
        className="bg-red-500 text-white px-3 py-1 rounded"
      >
        Login
      </button>)}

    </div>
  );
}

export default Navbar;