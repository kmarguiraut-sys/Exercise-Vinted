import "./Payment.css";
import Cookies from "js-cookie";
import { Navigate, useLocation } from "react-router-dom";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import CheckoutForm from "../../components/CheckoutForm/CheckoutForm";

const stripePromise = loadStripe(
  "pk_test_51HCObyDVswqktOkX6VVcoA7V2sjOJCUB4FBt3EOiAdSz5vWudpWxwcSY8z2feWXBq6lwMgAb5IVZZ1p84ntLq03H00LDVc2RwP",
);

const Payment = () => {
  const location = useLocation();
  const { price, title, id } = location.state;
  const token = Cookies.get("userToken");

  const options = {
    mode: "payment",

    amount: price * 100,

    currency: "eur",

    appearance: {},
  };

  return token ? (
    <main className="payment-page">
      <section className="payment-page__summary">
        <h1 className="payment-page__title">Résumé de la commande</h1>
        <div className="payment-page__line">
          <p>Commande</p> <p>{price.toFixed(2)} €</p>
        </div>
        <div className="payment-page__line">
          <p>Frais de protection acheteur</p> <p>{(0.4).toFixed(2)} €</p>
        </div>
        <div className="payment-page__line">
          <p>Frais de port</p> <p>{(0.8).toFixed(2)} €</p>
        </div>
      </section>
      <section className="payment-page__checkout">
        <div className="payment-page__line payment-page__line--total">
          <p>Total</p> <p>{(price + 1.2).toFixed(2)} €</p>
        </div>
        <p className="payment-page__description">
          Il ne vous reste plus qu'un étape pour vous offrir{" "}
          <span>{title}</span>. Vous allez payer {(price + 1.2).toFixed(2)} €
          (frais de protection et frais de port inclus).
        </p>
        <Elements stripe={stripePromise} options={options}>
          <CheckoutForm title={title} price={price} />
        </Elements>
      </section>
    </main>
  ) : (
    <Navigate to="/login" state={{ from: "/offers/" + id }} />
  );
};

export default Payment;
