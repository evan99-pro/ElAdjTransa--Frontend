import { useState } from "react";
import styles from "./RegisterPage.module.css";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { useNavigate } from "react-router-dom";
export default function Register() {
  const [form, setForm] = useState({
    email: "",
    password: "",
    password2: "",
    first_name: "",
    last_name: "",
    phone: ""
  });

  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(`https://eladjtransa-backend.onrender.com/api/auth/register/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      const data = await res.json();
      console.log("Réponse API:", data);

      if (!res.ok) {
        //setMessage(JSON.stringify(data.errors.email?.[0] +" "+ data.errors.phone?.[0]));
        const errorMsg = data.errors.email?.[0] || data.errors.phone?.[0] || "Erreur";
setMessage(errorMsg);
      setTimeout(() => {
  setMessage({});
}, 4000);
        return;
      }

      setMessage(data.message);


      //  Sauvegarde timer AVANT la redirection
        const expiry = Date.now() + 60 * 1000; // 60 secondes
        localStorage.setItem('otp_timer_expiry', expiry.toString());
      //  redirection vers OTP
        navigate(`/verify-otp?email=${form.email}`);

    } catch (err) {
      setMessage("Erreur serveur");
    }
  };
     

  return (
    <div className="w-100 vh-100 d-flex justify-content-center align-items-center flex-column bg-light">
      {message.email && <div className="text-danger">{message.email}</div>}
      {message.phone && <div className="text-danger">{message.phone}</div>}
      
    {/*
      <form onSubmit={handleSubmit}>
        <input name="first_name" onChange={handleChange} placeholder="Nom" />
        <input name="last_name" onChange={handleChange} placeholder="Prénom" />
        <input name="email" onChange={handleChange} placeholder="Email" />
        <input name="phone" onChange={handleChange} placeholder="Téléphone" />
        <input type="password" name="password" onChange={handleChange} placeholder="Mot de passe" />
        <input type="password" name="password2" onChange={handleChange} placeholder="Confirmer" />

        <button type="submit">S'inscrire</button>
      </form> */}

      
<form className={styles.form} onSubmit={handleSubmit}>
    <p className={styles.title}>Inscription </p>
    <p className={styles.message}>Inscrivez vous maintenant et obtenez un accès complet à notre application </p>
        <div className={styles.flex}>
        <label>
            <input required="True" placeholder="" type="text" className={styles.input} name="first_name" onChange={handleChange}/>
            <span>Firstname</span>
        </label>

        <label>
            <input required="True" placeholder="" type="text" className={styles.input} name="last_name" onChange={handleChange}/>
            <span>Lastname</span>
        </label>
    </div>  
            
    <label>
        <input required="True" placeholder="" type="email" className={styles.input} name="email" onChange={handleChange}/>
        <span>Email</span>
    </label> 

    <label className={styles.PhoneInputLabel}>
      <PhoneInput
        international
        defaultCountry="TG"
        value={form.phone}
        placeholder="Entrez votre numéro"
        className={styles.PhoneInput}
        onChange={(value) => setForm({ ...form, phone: value })}
        
      />
    </label>
        
    <label>
        <input required="True" placeholder="" type="password" className={styles.input} name="password" onChange={handleChange}/>
        <span>Password</span>
    </label>
    <label>
        <input required="True" placeholder="" type="password" className={styles.input} name="password2" onChange={handleChange}/>
        <span>Confirm password</span>
    </label>
    <button className={styles.submit} type="submit">Envoyer</button>
    <p className={styles.signin}>Avez vous déjà un compte  ? <span onClick={() => {navigate('/login')} } className={styles.sign}>se connecter</span> </p>
</form>

      
    </div>
  );
}
