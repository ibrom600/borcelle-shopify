import React, { useEffect, useState } from "react";
import { Col, Container, Row } from "react-bootstrap";
import { APIS } from "../services/Services";
import { Typewriter } from "react-simple-typewriter";
import FavouritCard from "../Public-Components/FavouritCard";
import { useApp } from "../context/Context";
import Loading from "../Public-Components/Loading";
const Favourite = () => {
  const { loading, favourites, fetchFavourites } = useApp();
  useEffect(() => {
    fetchFavourites();
  }, []);
  if (!loading) {
    return <Loading />;
  }
  return (
    <>
      <Container className="top mb-5">
        <Row>
          <Col lg={12}>
            <div className="back p-5">
              <h2>
                <Typewriter
                  words={["My favourite List", "Shop Now", "Best Deals"]}
                  loop={0}
                  cursor
                  cursorStyle="|"
                  typeSpeed={70}
                  deleteSpeed={50}
                  delaySpeed={1000}
                />
              </h2>
              <p>find your saved items and get ready to order</p>
              <Row>
                {favourites.length > 0 &&
                  favourites
                    .filter((f) => f.product !== null)
                    .map((f) => (
                      <Col lg={3} md={4}>
                        <FavouritCard
                          img={f.product?.image}
                          name={f.product?.name}
                          desc={f.product?.description}
                          price={f.product?.price}
                          id={f.product?.id}
                        />
                      </Col>
                    ))}
              </Row>
            </div>
          </Col>
        </Row>
      </Container>
    </>
  );
};
export default Favourite;

