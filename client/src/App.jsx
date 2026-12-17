import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import Header from "./components/Header";
import Directory from "./components/Directory";
import Admin from "./components/Admin";
import { getSavedUser, clearSession } from "./api";
import Checklist from "./components/Checklist";
import SignIn from "./components/SignIn";
import SuggestForm from "./components/SuggestForm";
import HelperChat from "./components/HelperChat";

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
      <HelperChat />
      <Routes>
        <Route path="/" element={<Directory user={user} />} />
        <Route path="/checklist" element={<Checklist user={user} />} />
        <Route path="/signin" element={<SignIn onAuth={setUser} />} />
        <Route path="/suggest" element={<SuggestForm />} />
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
