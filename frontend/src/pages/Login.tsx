import { Navigate } from "react-router-dom";
import AuthForm from "../components/Auth/AuthForm";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { token } = useAuth();

  if (token) return <Navigate to="/" replace />;

  return (
    <main className="geo-animated-bg flex min-h-screen items-center justify-center px-4">
      <section className="glass-panel w-full max-w-sm p-6">
        <p className="text-xs font-semibold uppercase text-cyan-300">GeoVerse OS</p>
        <h1 className="mt-2 text-3xl font-semibold text-white">Welcome back</h1>
        <p className="mt-2 text-sm text-slate-400">Sign in to open the geospatial intelligence workspace.</p>
        <div className="mt-5">
          <AuthForm initialMode="login" />
        </div>
      </section>
    </main>
  );
}
