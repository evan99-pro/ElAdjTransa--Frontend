import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function ResetPasswordPage() {
  const navigate = useNavigate();
  const location = useLocation();

  //  récupérer email depuis URL
  const params = new URLSearchParams(location.search);
  const emailFromUrl = params.get("email") || "";

  const [email, setEmail] = useState(emailFromUrl);
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [cooldown, setCooldown] = useState(false);

  //  RESET PASSWORD
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");
    setLoading(true);

    try {
      const res = await fetch(`https://eladjtransa-backend.onrender.com/api/auth/reset-password/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          otp_code: otp,
          new_password: password,
          new_password2: password2,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        //  gestion erreurs DRF
        const err =
          data.errors?.otp_code ||
          data.errors?.new_password ||
          data.errors?.email ||
          "Erreur";

        setError(Array.isArray(err) ? err[0] : err);
        setLoading(false);
        return;
      }

      //  succès
      setMessage(data.message || "Mot de passe réinitialisé");

      setTimeout(() => {
        navigate("/login");
      }, 2000);

    } catch (err) {
      console.error(err);
      setError("Erreur réseau");
    }

    setLoading(false);
  };

  //  RESEND OTP
  const handleResend = async () => {
    if (cooldown) return;

    setCooldown(true);

    try {
      const res = await fetch(`https://eladjtransa-backend.onrender.com/api/auth/resend-otp/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          purpose: "forgot_password",
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Erreur resend OTP");
      } else {
        setMessage("Nouveau code envoyé");
      }

    } catch (err) {
      console.error(err);
      setError("Erreur réseau");
    }

    //   30s
    setTimeout(() => {
      setCooldown(false);
    }, 30000);
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "400px" }}>
      <h3 className="mb-3">Réinitialiser le mot de passe</h3>

      <form onSubmit={handleSubmit}>
        {/* EMAIL */}
        <div className="mb-2">
          <label>Email</label>
          <input
            type="email"
            className="form-control "
            value={email}
            disabled
          />
        </div>

        {/* OTP */}
        <div className="mb-2">
          <label>Code OTP</label>
          <input
            type="text"
            className="form-control"
            placeholder="Entrez le code reçu"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            required
          />
        </div>

        {/* PASSWORD */}
        <div className="mb-2">
          <label>Nouveau mot de passe</label>
          <input
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {/* CONFIRM PASSWORD */}
        <div className="mb-3">
          <label>Confirmer mot de passe</label>
          <input
            type="password"
            className="form-control"
            value={password2}
            onChange={(e) => setPassword2(e.target.value)}
            required
          />
        </div>

        {/* erreur */}
        {error && (
          <div className="alert alert-danger">{error}</div>
        )}

        {/*  succès */}
        {message && (
          <div className="alert alert-success">{message}</div>
        )}

        {/* SUBMIT */}
        <button
          type="submit"
          className="btn btn-primary w-100 mb-2"
          disabled={loading}
        >
          {loading ? "Chargement..." : "Réinitialiser"}
        </button>
      </form>

      {/*  RESEND OTP */}
      <div className="text-center">
        <button
          className="btn btn-link"
          onClick={handleResend}
          disabled={cooldown}
        >
          {cooldown ? "Réessayez dans 30s" : "Renvoyer le code"}
        </button>
      </div>
    </div>
  );
}