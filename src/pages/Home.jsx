import React, { useEffect, useState } from "react";
import Offers from "../Components-H/Offers";
import { Col, Container, Row } from "react-bootstrap";
import Timer from "../Components-H/Timer";
import Back1 from "../Components-H/Back1";
import SourceCard1 from "../Components-H/SourceCard1";
import Form from "../Components-H/Form";
import Cards from "../Components-H/Cards";
import ServicesCard from "../Components-H/ServicesCard";
import Subsicribe from "../Components-H/Subsicribe";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Grid, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/grid";
import "swiper/css/pagination";
import Hero from "../Components-H/Hero";

const Home = () => {
  const [pdct, setPdct] = useState([]);
  const [pdct2, setPdct2] = useState([]);
  const [pdct3, setPdct3] = useState([]);
  const [pdct4, setPdct4] = useState([]);
  const [pdct5, setPdct5] = useState([]);
  const [hero, setHero] = useState([]);
  useEffect(() => {
    fetch("/file.json")
      .then((res) => {
        if (res.ok) {
          return res.json();
        }
      })
      .then((data) => {
        console.log(data);
        setPdct(data.offers);
        setPdct2(data.source1);
        setPdct3(data.source2);
        setPdct4(data.items);
        setPdct5(data.extra);
        console.log(data.extra);
        setHero(data.hero);
        console.log("src = " + hero);
      });
  }, []);

  return (
    <div>
      <Container>
        <Row className="mrr">
          <Col
            lg={12}
            data-aos="flip-left"
            data-aos-easing="ease-out-cubic"
            data-aos-duration="2000"
          >
            <Hero images={hero} />
          </Col>
        </Row>

        <Row className="mb-4 ">
          <Col lg={3} className="left">
            <Timer />
          </Col>

          <Col lg={9} className="right">
            <Swiper
              spaceBetween={0}
              loop={true}
              onSlideChange={() => console.log("slide change")}
              onSwiper={(swiper) => console.log(swiper)}
              breakpoints={{
                400: {
                  slidesPerView: 2,
                  spaceBetween: 0,
                },
                640: {
                  slidesPerView: 3,
                  spaceBetween: 0,
                },
                768: {
                  slidesPerView: 2,
                  spaceBetween: 0,
                },
                1024: {
                  slidesPerView: 4,
                  spaceBetween: 0,
                },
              }}
            >
              {pdct.map((off) => (
                <SwiperSlide>
                  <Offers title={off.title} src={off.src} sale={off.sale} />
                </SwiperSlide>
              ))}
            </Swiper>
          </Col>
        </Row>

        <Row className="mb-4 ">
          <Col lg={3} className="left">
            <Back1 img="/imgs/Back-1.png" title="Home and outdoor" />
          </Col>
          <Col lg={9} className="right">
            <Swiper
              className="swiperyy"
              grid={{
                rows: 2,
              }}
              breakpoints={{
                400: {
                  slidesPerView: 2,
                  grid: { rows: 2 },
                },
                768: {
                  slidesPerView: 4,
                  grid: { rows: 1 },
                },
                1024: {
                  slidesPerView: 4,
                  grid: { rows: 2 },
                },
              }}
              modules={[Grid, Pagination]}
            >
              {pdct2.map((soc, index) => (
                <SwiperSlide key={index}>
                  <SourceCard1
                    title={soc.title}
                    price={soc.price}
                    img={soc.img}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </Col>
        </Row>
        <Row className="mb-4">
          <Col lg={3} className="left">
            <Back1
              img="/imgs/Back-2.png"
              title="Consumer electronics and gadgets"
            />
          </Col>
          <Col lg={9} className="right">
            <Swiper
              className="swiperyy"
              grid={{
                rows: 2,
              }}
              breakpoints={{
                400: {
                  slidesPerView: 2,
                  grid: { rows: 2 },
                },
                768: {
                  slidesPerView: 4,
                  grid: { rows: 1 },
                },
                1024: {
                  slidesPerView: 4,
                  grid: { rows: 2 },
                },
              }}
              modules={[Grid, Pagination]}
            >
              <div className="bdr">
                {pdct3.map((soc) => (
                  <SwiperSlide>
                    <SourceCard1
                      title={soc.title}
                      price={soc.price}
                      img={soc.img}
                    />
                  </SwiperSlide>
                ))}
              </div>
            </Swiper>
          </Col>
        </Row>
        <Row className="my-5">
          <Col lg={12}>
            <div className="main-form">
              <div className="grad">
                <Row>
                  <Col lg={7}>
                    <div className="ps-5 pt-5 txt3">
                      <h3>
                        An easy way to send <br /> requests to all suppliers
                      </h3>
                      <p>
                        Lorem ipsum dolor sit amet, consectetur adipisicing{" "}
                        <br /> elit, sed do eiusmod tempor incididunt.
                      </p>
                    </div>
                  </Col>
                  <Col lg={5}>
                    <Form />
                  </Col>
                </Row>
              </div>
            </div>
          </Col>
        </Row>
        <Row>
          <Col lg={12}>
            <div className="d-flex flex-wrap gap-3">
              {pdct4.map((pdct) => (
                <Cards img={pdct.img} desc={pdct.desc} price={pdct.price} />
              ))}
            </div>
          </Col>
        </Row>
        <Row className="my-4">
          <Col lg={12}>
            <h4 className="mb-3">Our extra services</h4>
          </Col>
          {pdct5.map((pdct) => (
            <Col lg={3} xs={6}>
              <ServicesCard
                img={pdct.img}
                iconImg={pdct.iconImg}
                desc={pdct.desc}
              />
            </Col>
          ))}
        </Row>
      </Container>
      <div className="backcolor">
        <Container>
          <Row>
            <Col lg={12}>
              <Subsicribe />
            </Col>
          </Row>
        </Container>
      </div>
    </div>
  );
};

export default Home;
