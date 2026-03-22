import "./Offer.css";
import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

const Offer = () => {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const { id } = useParams();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          "https://lereacteur-vinted-api.herokuapp.com/offer/" + id,
        );
        console.log("ici details de l'offre =>", response.data);
        setData(response.data);
        setIsLoading(false);
      } catch (error) {
        console.log(error);
      }
    };
    fetchData();
  }, [id]);

  return (
    <main className="offer-page">
      <div className="app-container">
        {isLoading ? (
          <p>Loading...</p>
        ) : (
          <section className="offer-page__content">
            <img
              className="offer-page__image"
              src={data.product_image.secure_url}
              alt="grand aperçu de l'offre"
            />
            <aside className="offer-page__panel">
              <div className="offer-page__details-top">
                <p className="offer-page__price">{data.product_price} €</p>
                {data.product_details.map((element, index) => {
                  const keys = Object.keys(element);
                  return (
                    <div
                      className="offer-page__detail-row"
                      key={index + element[keys[0]]}
                    >
                      <p>{keys[0]}</p> <p>{element[keys[0]]}</p>
                    </div>
                  );
                })}
              </div>

              <h1 className="offer-page__title">{data.product_name}</h1>
              <Link
                to="/payment"
                state={{
                  title: data.product_name,
                  price: data.product_price,
                  id: data._id,
                }}
              >
                <button className="offer-page__buy-button">Acheter</button>
              </Link>
            </aside>
          </section>
        )}
      </div>
    </main>
  );
};

export default Offer;
