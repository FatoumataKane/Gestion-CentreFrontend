import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/login", { email, password });

      // Stocker token + infos utilisateur
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      // Si c’est un super admin → rediriger vers l’admin dashboard
      if (res.data.user.role_id === 1) { // role_id = admin
        navigate("/admin");
      } else {
        navigate("/"); // rediriger vers le dashboard général
      }
    } catch (err) {
      setError("Email ou mot de passe invalide");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-orange-50 px-4">
      <div className="w-full max-w-md bg-white/90 backdrop-blur-md rounded-2xl shadow-lg p-8 border border-gray-100">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <img src="/awd-logo.webp" alt="AWD" className="h-12 w-auto" />
        </div>

        {/* Titre */}
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Connexion à votre compte
        </h2>

        {/* Formulaire */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Email</label>
            <input
              type="email"
              placeholder="vous@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-300 transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Mot de passe</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-300 transition"
            />
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button
            type="submit"
            className="w-full py-2.5 rounded-lg text-white font-medium shadow-sm bg-gradient-to-r from-blue-400/80 via-orange-300/70 to-blue-500/80 hover:opacity-90 transition"
          >
            Se connecter
          </button>
        </form>

        {/* Lien inscription */}
        <p className="mt-6 text-center text-sm text-gray-500">
          Pas encore inscrit ?{" "}
          <Link to="/register" className="text-blue-600 font-medium hover:underline">
            Créez un compte
          </Link>
        </p>
      </div>
    </div>
  );
}
