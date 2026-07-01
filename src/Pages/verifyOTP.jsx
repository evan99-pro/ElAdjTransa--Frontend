import { useState, useEffect, useRef } from "react";
import { FaSpinner, FaCheckCircle, FaExclamationCircle } from "react-icons/fa";
import styles from "./verifyOTP.module.css";

const OTP_TIMER_KEY = "otp_timer_expiry";
const OTP_DURATION = 60; // secondes

export default function VerifyOTP() {
  const [otpArray, setOtpArray] = useState(["", "", "", "", "", ""]);
  const [message, setMessage] = useState({ text: "", type: "" });
  const [timer, setTimer] = useState(() => {
    // Restaure le timer au chargement
    const saved = localStorage.getItem(OTP_TIMER_KEY);
   
    if (saved) {
      const remaining = Math.floor((parseInt(saved) - Date.now()) / 1000);
      
      return remaining > 0 ? remaining : 0;
    }
    return OTP_DURATION;
  });
  const [loadingVerify, setLoadingVerify] = useState(false);
  const [loadingResend, setLoadingResend] = useState(false);

  const inputsRef = useRef([]);
  const email = new URLSearchParams(window.location.search).get("email");

  //  Gère le compte à rebours
  useEffect(() => {
    if (timer <= 0) {
      localStorage.removeItem(OTP_TIMER_KEY);
      return;
    }

    const interval = setInterval(() => {
      setTimer((t) => {
        if (t <= 1) {
          localStorage.removeItem(OTP_TIMER_KEY);
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);

  const startTimer = (seconds = OTP_DURATION) => {
    const expiry = Date.now() + seconds * 1000;
    localStorage.setItem(OTP_TIMER_KEY, expiry.toString());
    setTimer(seconds);
  };

  const showMessage = (text, type) => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: "", type: "" }), 4000);
  };

  const handleChange = (value, index) => {
    if (!/^[0-9]?$/.test(value)) return;
    const newOtp = [...otpArray];
    newOtp[index] = value;
    setOtpArray(newOtp);
    if (value && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otpArray[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const resendOTP = async () => {
    setLoadingResend(true);
    try {
      const res = await fetch(`https://eladjtransa-backend.onrender.com/api/auth/resend-otp/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, purpose: "signup" }),
      });
      const data = await res.json();
      if (!res.ok) {
        showMessage(data.error || "Erreur lors de l'envoi", "error");
        return;
      }
      showMessage(" Nouveau code envoyé avec succès !", "success");
      startTimer(OTP_DURATION); 
    } catch (err) {
      showMessage("Erreur de connexion au serveur", "error");
    } finally {
      setLoadingResend(false);
    }
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    setLoadingVerify(true);
    const otp = otpArray.join("");

    if (otp.length !== 6) {
      showMessage("Veuillez entrer les 6 chiffres", "error");
      setLoadingVerify(false);
      return;
    }

    try {
      const res = await fetch(`https://eladjtransa-backend.onrender.com/api/auth/verify-otp/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp }),
      });
      const data = await res.json();
      if (!res.ok) {
        showMessage(data.error || "Code invalide", "error");
        setLoadingVerify(false); //nouveau
        return;
      }
      
      localStorage.removeItem(OTP_TIMER_KEY);
      localStorage.setItem("access", data.access);
      localStorage.setItem("refresh", data.refresh);

      if (data.user) {
      localStorage.setItem("user", JSON.stringify(data.user));
    }
      showMessage(" Compte vérifié ! Redirection...", "success");


      setTimeout(() => {
        window.location.href = "/";
      }, 1500);
    } catch (err) {
      showMessage("Erreur de connexion au serveur", "error");
    } finally {
      setLoadingVerify(false);
    }
  };

  return (
    <div className="d-flex w-100 vh-100 align-items-center justify-content-center">
      <form className={styles["otp-Form"]} onSubmit={handleVerify}>
        <span className={styles.mainHeading}>Enter OTP</span>
        <p className={styles.otpSubheading}>
          We have sent a verification code to your email. VERIFY YOUR SPAM ALSO
        </p>

        {/* Message de succès/erreur */}
        {message.text && (
          <div className={`message-banner ${message.type === "success" ? "message-success" : "message-error"}`}>
            {message.type === "success" ? <FaCheckCircle /> : <FaExclamationCircle />}
            <span>{message.text}</span>
          </div>
        )}

        <div className={styles.inputContainer}>
          {otpArray.map((digit, index) => (
            <input
              key={index}
              ref={(el) => (inputsRef.current[index] = el)}
              type="text"
              inputMode="numeric"
              maxLength="1"
              className={styles["otp-input"]}
              value={digit}
              onChange={(e) => handleChange(e.target.value, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              required
              autoComplete="one-time-code"
            />
          ))}
        </div>

        <button className={styles.verifyButton} type="submit" disabled={loadingVerify}>
          {loadingVerify ? <><FaSpinner className="spin-icon" /> Vérification...</> : "Verify"}
        </button>

        <button
          type="button"
          onClick={resendOTP}
          disabled={timer > 0 || loadingResend}
          className={styles.resendBtn}
        >
          {loadingResend ? (
            <><FaSpinner className="spin-icon" /> Envoi...</>
          ) : timer > 0 ? (
            `Renvoyer dans ${timer}s`
          ) : (
            "Renvoyer le code"
          )}
        </button>
      </form>

      <style>{`
        .spin-icon {
          animation: spin 0.6s linear infinite;
          margin-right: 6px;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        .verifyButton:disabled,
        .resendBtn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }
        .message-banner {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 16px;
          border-radius: 10px;
          margin-bottom: 15px;
          font-size: 14px;
          font-weight: 500;
          animation: slideDown 0.3s ease;
        }
        .message-success {
          background: #e8f5e9;
          color: #2e7d32;
          border: 1px solid #c8e6c9;
        }
        .message-error {
          background: #fff5f5;
          color: #c62828;
          border: 1px solid #ffcdd2;
        }
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}