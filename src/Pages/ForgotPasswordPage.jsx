import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setMessage("");

    try {
      const res = await fetch(`https://eladjtransa-backend.onrender.com/api/auth/forgot-password/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.errors?.email || "Une erreur est survenue");
        setLoading(false);
        return;
      }

      //  succès
      setMessage(data.message || "OTP envoyé");

      //  redirection après 2s
      setTimeout(() => {
        navigate(`/reset-password?email=${email}`);
      }, 2000);

    } catch (err) {
      console.error(err);
      setError("Erreur réseau");
    }

    setLoading(false);
  };

  return (
    <div className="w-100 vh-100 bg-light">
    <div className="container d-flex flex-column align-items-center justify-content-center w-100 vh-100" style={{ maxWidth: "400px" }}>
      <h3 className="mb-3 fw-bold">Mot de passe oublié</h3>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Email</label>
          <input
            type="email"
            className="form-control border_round"
            placeholder="Entrez votre email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        {/*  erreur */}
        {error && (
          <div className="alert alert-danger">{error}</div>
        )}

        {/*  succès */}
        {message && (
          <div className="alert alert-success">{message}</div>
        )}

        <button
          type="submit"
          className="btn btn-primary w-100"
          disabled={loading}
        >
          {loading ? "Envoi..." : "Envoyer le code"}
        </button>
      </form>
      
    </div>
   </div>
  );
      
}