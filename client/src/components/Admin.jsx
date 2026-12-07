import AuthForm from "./AuthForm";
import AddResourceForm from "./AddResourceForm";
import SuggestionList from "./SuggestionList";

export default function Admin({ user, onAuth, onLogout }) {
  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      {!user ? (
        <AuthForm onAuth={onAuth} />
      ) : (
        <div className="flex flex-col gap-4">
          <div className="max-w-2xl mx-auto w-full flex items-center justify-between">
            <p className="text-green-900 font-medium">
              Signed in as {user.name}
            </p>
            <button
              onClick={onLogout}
              className="text-sm text-green-700 underline"
            >
              Sign out
            </button>
          </div>
          <AddResourceForm />
          <SuggestionList />
        </div>
      )}
    </main>
  );
}
