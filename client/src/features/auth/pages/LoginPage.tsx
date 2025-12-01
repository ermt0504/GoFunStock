import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/lib/auth-context";
import { Package, Eye, EyeOff, AlertCircle } from "lucide-react";

export function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      await login(username, password);
      navigate("/app");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur de connexion");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div 
      className="min-h-screen bg-gradient-to-br from-primary/5 via-base-100 to-base-200 flex items-center justify-center p-4"
      data-testid="login-page"
    >
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-2xl mb-4 shadow-lg">
            <Package className="w-8 h-8 text-primary-content" />
          </div>
          <h1 className="text-3xl font-bold text-base-content">Go&Fun</h1>
          <p className="text-base-content/60 mt-2">Plateforme de gestion B2B</p>
        </div>

        <div className="card bg-base-100 shadow-xl border border-base-300">
          <div className="card-body p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-center mb-6 text-base-content">
              Connexion
            </h2>

            {error && (
              <div className="alert alert-error mb-4" data-testid="alert-error">
                <AlertCircle className="w-5 h-5" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="form-control">
                <label className="label" htmlFor="username">
                  <span className="label-text font-medium">Nom d'utilisateur</span>
                </label>
                <input
                  id="username"
                  type="text"
                  className="input input-bordered w-full focus:input-primary"
                  placeholder="Entrez votre identifiant"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  data-testid="input-username"
                />
              </div>

              <div className="form-control">
                <label className="label" htmlFor="password">
                  <span className="label-text font-medium">Mot de passe</span>
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    className="input input-bordered w-full pr-12 focus:input-primary"
                    placeholder="Entrez votre mot de passe"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    data-testid="input-password"
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-base-content/50 hover:text-base-content"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                    data-testid="button-toggle-password"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              <div className="form-control">
                <label className="label cursor-pointer justify-start gap-2">
                  <input 
                    type="checkbox" 
                    className="checkbox checkbox-primary checkbox-sm"
                    data-testid="checkbox-remember"
                  />
                  <span className="label-text">Se souvenir de moi</span>
                </label>
              </div>

              <button
                type="submit"
                className={`btn btn-primary w-full ${isLoading ? "loading" : ""}`}
                disabled={isLoading}
                data-testid="button-login"
              >
                {isLoading ? (
                  <>
                    <span className="loading loading-spinner loading-sm"></span>
                    Connexion...
                  </>
                ) : (
                  "Se connecter"
                )}
              </button>
            </form>

            <div className="divider text-xs text-base-content/50">COMPTES DE TEST</div>

            <div className="grid grid-cols-3 gap-2 text-xs">
              <button
                type="button"
                className="btn btn-ghost btn-sm normal-case"
                onClick={() => {
                  setUsername("admin");
                  setPassword("admin");
                }}
                data-testid="button-quick-admin"
              >
                Admin
              </button>
              <button
                type="button"
                className="btn btn-ghost btn-sm normal-case"
                onClick={() => {
                  setUsername("commercial");
                  setPassword("commercial");
                }}
                data-testid="button-quick-commercial"
              >
                Commercial
              </button>
              <button
                type="button"
                className="btn btn-ghost btn-sm normal-case"
                onClick={() => {
                  setUsername("warehouse");
                  setPassword("warehouse");
                }}
                data-testid="button-quick-warehouse"
              >
                Entrepot
              </button>
            </div>
          </div>
        </div>

        <p className="text-center text-sm text-base-content/50 mt-6">
          Go&Fun Energy - Tous droits reserves
        </p>
      </div>
    </div>
  );
}
