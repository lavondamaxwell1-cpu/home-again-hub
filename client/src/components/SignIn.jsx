import { useNavigate } from "react-router-dom";
import AuthForm from "./AuthForm";

export default function SignIn({ onAuth }) {
  const navigate = useNavigate();

  function handleAuth(user) {
    onAuth(user);
    navigate("/");
  }

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <p className="text-center text-gray-700 mb-5 max-w-md mx-auto">
        An account lets you save favorite resources and keep your First 30 Days
        checkmarks, so they’re here when you come back.
      </p>
      <AuthForm onAuth={handleAuth} />
    </main>
  );
}
