import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import Header from "./components/Header";
import Directory from "./components/Directory";
import Admin from "./components/Admin";
import { getSavedUser, clearSession } from "./api";

export default function App() {
  const [user, setUser] = useState(getSavedUser);

  function handleLogout() {
    clearSession();
    setUser(null);
  }

  return (
    <div className="min-h-screen bg-amber-50">
      <NavBar user={user} onLogout={handleLogout} />
      <Header />
      <Routes>
        <Route path="/" element={<Directory />} />
        <Route
          path="/admin"
          element={
            <Admin user={user} onAuth={setUser} onLogout={handleLogout} />
          }
        />
      </Routes>
    </div>
  );
}
