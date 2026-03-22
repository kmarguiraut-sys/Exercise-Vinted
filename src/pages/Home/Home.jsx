import "./Home.css";
import axios from "axios";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Home = ({ title, priceMin, priceMax }) => {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        let filters = "";
        if (title) {
          filters += "?title=" + title;
        }
        if (priceMin) {
          if (filters) {
            filters += "&priceMin=" + priceMin;
          } else {
            filters += "?priceMin=" + priceMin;
          }
        }
        if (priceMax) {
          if (filters) {
            filters += "&priceMax=" + priceMax;
          } else {
            filters += "?priceMax=" + priceMax;
          }
        }
        const response = await axios.get(
          "https://lereacteur-vinted-api.herokuapp.com/offers" + filters,
        );
        setData(response.data);
        setIsLoading(false);
      } catch (error) {
        console.log(error);
      }
    };
    fetchData();
  }, [title, priceMin, priceMax]);

  return (
    <main className="catalog-page">
      <div className="app-container">
        {isLoading ? (
          <p className="catalog-page__loading">Loading...</p>
        ) : (
          <section className="catalog-grid">
            {data.offers.map((element) => {
              const brand =
                element.product_details.find((detail) => detail.MARQUE)?.MARQUE ||
                "";
              const size =
                element.product_details.find((detail) => detail.TAILLE)?.TAILLE ||
                "";

              return (
                <Link
                  to={"/offers/" + element._id}
                  key={element._id}
                  className="catalog-card-link"
                >
                  <article className="catalog-card">
                    <div className="catalog-card__owner">
                      {element.owner.account.avatar && (
                        <img
                          src={element.owner.account.avatar.secure_url}
                          alt="portrait de l'utilisateur"
                        />
                      )}

                      <p>{element.owner.account.username}</p>
                    </div>
                    <img
                      className="catalog-card__image"
                      src={element.product_image.secure_url}
                      alt="aperçu de l'offre"
                    />
                    <p className="catalog-card__price">{element.product_price} €</p>
                    <p className="catalog-card__meta">{brand}</p>
                    <p className="catalog-card__meta">{size}</p>
                  </article>
                </Link>
              );
            })}
          </section>
        )}
      </div>
    </main>
  );
};

export default Home;
