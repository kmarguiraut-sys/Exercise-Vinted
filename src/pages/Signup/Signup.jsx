import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";

import "./Signup.css";

const Signup = ({ handleToken, setIsConnected }) => {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [newsletter, setNewsletter] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (event, setState) => {
    setState(event.target.value);
  };

  return (
    <main className="auth-page">
      <div className="app-container auth-page__container">
        <h1 className="auth-page__title">S'inscrire</h1>
        <form
          className="auth-form"
          onSubmit={async (event) => {
            event.preventDefault();
            // envoyer les données à l'API pour obtenir un token (qui confirmera qu'on est bien authentifié)
            // vérifie que les valeurs sont les bonnes :
            console.log(username, email, password, newsletter);

            try {
              const response = await axios.post(
                "https://lereacteur-vinted-api.herokuapp.com/user/signup",
                {
                  email: email,
                  username: username,
                  password: password,
                  newsletter: newsletter,
                },
              );
              console.log(response.data);
              if (response.data.token) {
                setErrorMessage("");

                Cookies.set("userToken", response.data.token);

                setIsConnected(response.data.token);

                navigate("/");
              }
            } catch (error) {
              if (error.response) {
                setErrorMessage(error.response.data.message);
              } else {
                console.log(error);
              }
            }
          }}
        >
          <input
            type="text"
            placeholder="Nom d'utilisateur"
            value={username}
            onChange={(event) => {
              setUsername(event.target.value);
            }}
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(event) => {
              handleChange(event, setEmail);
            }}
          />
          <input
            type="password"
            placeholder="Mot de passe"
            value={password}
            onChange={(event) => {
              handleChange(event, setPassword);
            }}
          />
          <input
            type="checkbox"
            checked={newsletter}
            onChange={(event) => {
              setNewsletter(event.target.checked);
            }}
          />

          <button className="auth-form__submit">S'inscrire</button>
        </form>
        <Link to="/login" className="auth-page__switch-link">
          Tu as déjà un compte ? Connecte-toi !
        </Link>
        {errorMessage && <p className="form-error-message">{errorMessage}</p>}
      </div>
    </main>
  );
};

export default Signup;
