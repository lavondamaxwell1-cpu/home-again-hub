import { useState } from "react";
import { login, register } from "../api";

export default function AuthForm({ onAuth }) {
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      const user =
        mode === "login"
          ? await login(email, password)
          : await register(name, email, password);
      onAuth(user);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl shadow p-6 max-w-md mx-auto flex flex-col gap-3"
    >
      <h2 className="text-xl font-bold text-green-900">
        {mode === "login" ? "Admin sign in" : "Create admin account"}
      </h2>
      {mode === "register" && (
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          required
          className="border rounded-lg px-3 py-2"
        />
      )}
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        required
        className="border rounded-lg px-3 py-2"
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
        required
        className="border rounded-lg px-3 py-2"
      />
      {error && <p className="text-red-700 text-sm">{error}</p>}
      <button
        type="submit"
        className="bg-green-800 text-white rounded-lg py-2 font-semibold"
      >
        {mode === "login" ? "Sign in" : "Create account"}
      </button>
      <button
        type="button"
        onClick={() => setMode(mode === "login" ? "register" : "login")}
        className="text-sm text-green-700 underline"
      >
        {mode === "login"
          ? "Need an account? Create one"
          : "Already have an account? Sign in"}
      </button>
    </form>
  );
}
