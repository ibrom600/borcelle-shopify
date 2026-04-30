import React, { useEffect, useState } from "react";
import { Col, Container, Row } from "react-bootstrap";
import Product from "../Components-P/Product";
import Subsicribe from "../Components-H/Subsicribe";
import { APIS } from "../services/Services";
import { Accordion } from "react-bootstrap";
import Loading from "../Public-Components/Loading";
import Button from "react-bootstrap/Button";
import Offcanvas from "react-bootstrap/Offcanvas";
import "bootstrap/dist/css/bootstrap.min.css";
import { useApp } from "../context/Context";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [productss, setProductss] = useState([]);
  const [features, setFeature] = useState("coll");
  const [from, setFrom] = useState(0);
  const [to, setTo] = useState(5000);
  const [orderby, setBy] = useState("price");
  const [search, setSearch] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [sort, setSort] = useState("asc");
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const { searchh, setSearchh } = useApp();

  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const params = new URLSearchParams();
  const pages = Array.from({ length: lastPage }, (_, i) => i + 1);

  selectedCategories.forEach((id) => {
    params.append("category_id", id);
  });

  useEffect(() => {
    fetch(
      `${APIS.baseUrl}${APIS.endPoints.product}?order_by=${orderby}&order=${sort}&price_from=${from}&price_to=${to}&search=${search} ${searchh}&${params.toString()}&page=${page}`,
    )
      .then((res) => {
        if (!res.ok) {
          throw new Error("Error loading file");
        }
        return res.json();
      })
      .then((data) => {
        console.log("DATA:", data);
        setProducts(data.data);
        setProductss(data);
        setLoading(false);
        setLastPage(data.meta.last_page);
      })
      .catch((err) => console.log("ERROR:", err));
    if (localStorage.getItem("column")) {
      setFeature("coll");
    }
  }, [orderby, from, search, sort, to, selectedCategories, page, searchh]);

  if (loading === true) {
    return <Loading />;
  }

  return (
    <>
      <Container>
        <Row className="top">
          <Col lg={3} className="none" data-aos="fade-right">
            <div>
              <Accordion defaultActiveKey="0" alwaysOpen>
                <Accordion.Item eventKey="0">
                  <Accordion.Header>filters</Accordion.Header>
                  <Accordion.Body>
                    <div>
                      <div className="ca "> order by :</div>
                      <div className="d-flex gap-3">
                        <div className="pt-1">
                          <input
                            type="radio"
                            id="re1"
                            name="z"
                            className="radio"
                            checked={orderby === "price"}
                            value="price"
                            onChange={(e) => {
                              setBy(e.target.value);
                            }}
                          />
                        </div>
                        <div>
                          <label htmlFor="re1" className="lab ">
                            price
                          </label>
                        </div>
                      </div>
                      <div className="d-flex gap-3">
                        <div className="pt-1">
                          <input
                            type="radio"
                            id="re2"
                            name="z"
                            className="radio"
                            value="name"
                            onChange={(e) => {
                              setBy(e.target.value);
                            }}
                          />
                        </div>
                        <div>
                          <label htmlFor="re2" className="lab">
                            name
                          </label>
                        </div>
                      </div>
                      <div className="d-flex gap-3">
                        <div className="pt-1">
                          <input
                            type="radio"
                            id="re3"
                            name="z"
                            className="radio"
                            value="created_at"
                            onChange={(e) => {
                              setBy(e.target.value);
                            }}
                          />
                        </div>
                        <div>
                          <label htmlFor="re3" className="lab">
                            created_at
                          </label>
                        </div>
                      </div>
                      <div className="d-flex gap-3">
                        <div className="pt-1">
                          <input
                            type="radio"
                            id="re4"
                            name="z"
                            className="radio"
                            value="most_purchased"
                            onChange={(e) => {
                              setBy(e.target.value);
                            }}
                          />
                        </div>
                        <div>
                          <label htmlFor="re4" className="lab">
                            most_purchased
                          </label>
                        </div>
                      </div>
                    </div>
                    <div className="mb-2 mt-3 pt-4 ca c">Price :</div>
                    <div className="d-flex justify-content-between">
                      <div>min : {from}</div>
                      <div>max : {to}</div>
                    </div>
                    <div className="d-flex align-items-center">
                      <div className="rotate">
                        <input
                          type="range"
                          step={50}
                          min="0"
                          max="2000"
                          value={from}
                          onChange={(e) => {
                            setFrom(e.target.value);
                          }}
                          className="myRange"
                          style={{ "--value": `${from}%` }}
                        />
                      </div>
                      <div className="ro ">
                        <input
                          type="range"
                          step={50}
                          min="2000"
                          max="15000"
                          value={to}
                          onChange={(e) => setTo(e.target.value)}
                          className="myRange"
                          style={{ "--value": `${to}%` }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="ca c mt-3 pt-4">Tybe :</div>
                      <div className="d-flex gap-3">
                        <div>
                          <input
                            type="radio"
                            id="a"
                            value="1"
                            name="tamkeen"
                            onChange={(e) => {
                              const value = e.target.value;

                              setSelectedCategories((prev) => {
                                if (e.target.checked) {
                                  return [...prev, value]; // إضافة
                                } else {
                                  return prev.filter((item) => item !== value); // حذف
                                }
                              });
                            }}
                          />
                        </div>
                        <div>
                          <label htmlFor="a">electronics</label>
                        </div>
                      </div>
                      <div className="d-flex gap-3">
                        <div>
                          <input
                            id="b"
                            type="radio"
                            value="7"
                            name="tamkeen"
                            onChange={(e) => {
                              const value = e.target.value;

                              setSelectedCategories((prev) => {
                                if (e.target.checked) {
                                  return [...prev, value]; // إضافة
                                } else {
                                  return prev.filter((item) => item !== value); // حذف
                                }
                              });
                            }}
                          />
                        </div>
                        <div>
                          <label htmlFor="b">mobile phone</label>
                        </div>
                      </div>
                      <div className="d-flex gap-3">
                        <div>
                          <input
                            id="x"
                            type="radio"
                            value="8"
                            name="tamkeen"
                            onChange={(e) => {
                              const value = e.target.value;

                              setSelectedCategories((prev) => {
                                if (e.target.checked) {
                                  return [...prev, value]; // إضافة
                                } else {
                                  return prev.filter((item) => item !== value); // حذف
                                }
                              });
                            }}
                          />
                        </div>
                        <div>
                          <label htmlFor="x">Chromebooks</label>
                        </div>
                      </div>
                      <div className="d-flex gap-3">
                        <div>
                          <input
                            id="c"
                            type="radio"
                            value="9"
                            name="tamkeen"
                            onChange={(e) => {
                              const value = e.target.value;

                              setSelectedCategories((prev) => {
                                if (e.target.checked) {
                                  return [...prev, value]; // إضافة
                                } else {
                                  return prev.filter((item) => item !== value); // حذف
                                }
                              });
                            }}
                          />
                        </div>
                        <div>
                          <label htmlFor="c">MacBook</label>
                        </div>
                      </div>

                      <div className="d-flex gap-3">
                        <div>
                          <input
                            id="e"
                            type="radio"
                            value="10"
                            name="tamkeen"
                            onChange={(e) => {
                              const value = e.target.value;

                              setSelectedCategories((prev) => {
                                if (e.target.checked) {
                                  return [...prev, value]; // إضافة
                                } else {
                                  return prev.filter((item) => item !== value); // حذف
                                }
                              });
                            }}
                          />
                        </div>
                        <div>
                          <label htmlFor="e">Cameras</label>
                        </div>
                      </div>
                      <div className="d-flex gap-3">
                        <div>
                          <input
                            id="f"
                            type="radio"
                            value="11"
                            name="tamkeen"
                            onChange={(e) => {
                              const value = e.target.value;

                              setSelectedCategories((prev) => {
                                if (e.target.checked) {
                                  return [...prev, value]; // إضافة
                                } else {
                                  return prev.filter((item) => item !== value); // حذف
                                }
                              });
                            }}
                          />
                        </div>
                        <div>
                          <label htmlFor="f">TV</label>
                        </div>
                      </div>
                      <div className="d-flex gap-3">
                        <div>
                          <input
                            id="g"
                            type="radio"
                            value="12"
                            name="tamkeen"
                            onChange={(e) => {
                              const value = e.target.value;

                              setSelectedCategories((prev) => {
                                if (e.target.checked) {
                                  return [...prev, value]; // إضافة
                                } else {
                                  return prev.filter((item) => item !== value); // حذف
                                }
                              });
                            }}
                          />
                        </div>
                        <div>
                          <label htmlFor="g">Headphones</label>
                        </div>
                      </div>
                      <div className="d-flex gap-3">
                        <div>
                          <input
                            id="z"
                            type="radio"
                            value="13"
                            name="tamkeen"
                            onChange={(e) => {
                              const value = e.target.value;

                              setSelectedCategories((prev) => {
                                if (e.target.checked) {
                                  return [...prev, value]; // إضافة
                                } else {
                                  return prev.filter((item) => item !== value); // حذف
                                }
                              });
                            }}
                          />
                        </div>
                        <div>
                          <label htmlFor="z">desktop computer</label>
                        </div>
                      </div>
                      <div className="d-flex gap-3">
                        <div>
                          <input
                            id="h"
                            type="radio"
                            value="14"
                            name="tamkeen"
                            onChange={(e) => {
                              const value = e.target.value;

                              setSelectedCategories((prev) => {
                                if (e.target.checked) {
                                  return [...prev, value]; // إضافة
                                } else {
                                  return prev.filter((item) => item !== value); // حذف
                                }
                              });
                            }}
                          />
                        </div>
                        <div>
                          <label htmlFor="h">Windows PCs</label>
                        </div>
                      </div>
                      <div className="d-flex gap-3">
                        <div>
                          <input
                            id="i"
                            type="radio"
                            value="15"
                            name="tamkeen"
                            onChange={(e) => {
                              const value = e.target.value;

                              setSelectedCategories((prev) => {
                                if (e.target.checked) {
                                  return [...prev, value]; // إضافة
                                } else {
                                  return prev.filter((item) => item !== value); // حذف
                                }
                              });
                            }}
                          />
                        </div>
                        <div>
                          <label htmlFor="i">Mac pc</label>
                        </div>
                      </div>
                      <div className="d-flex gap-3">
                        <div>
                          <input
                            id="j"
                            type="radio"
                            value="16"
                            name="tamkeen"
                            onChange={(e) => {
                              const value = e.target.value;

                              setSelectedCategories((prev) => {
                                if (e.target.checked) {
                                  return [...prev, value]; // إضافة
                                } else {
                                  return prev.filter((item) => item !== value); // حذف
                                }
                              });
                            }}
                          />
                        </div>
                        <div>
                          <label htmlFor="j">Tablets</label>
                        </div>
                      </div>
                      <div className="d-flex gap-3">
                        <div>
                          <input
                            id="k"
                            type="radio"
                            value="17"
                            name="tamkeen"
                            onChange={(e) => {
                              const value = e.target.value;

                              setSelectedCategories((prev) => {
                                if (e.target.checked) {
                                  return [...prev, value]; // إضافة
                                } else {
                                  return prev.filter((item) => item !== value); // حذف
                                }
                              });
                            }}
                          />
                        </div>
                        <div>
                          <label htmlFor="k">Gaming Accessories</label>
                        </div>
                      </div>
                      <div className="d-flex gap-3">
                        <div>
                          <input
                            id="l"
                            type="radio"
                            value="18"
                            name="tamkeen"
                            onChange={(e) => {
                              const value = e.target.value;

                              setSelectedCategories((prev) => {
                                if (e.target.checked) {
                                  return [...prev, value]; // إضافة
                                } else {
                                  return prev.filter((item) => item !== value); // حذف
                                }
                              });
                            }}
                          />
                        </div>
                        <div>
                          <label htmlFor="l">smartwatches</label>
                        </div>
                      </div>
                    </div>
                  </Accordion.Body>
                </Accordion.Item>
              </Accordion>
            </div>
          </Col>
          <Col lg={9} xs={12}>
            <div
              className="d-flex justify-content-between box mb-3"
              data-aos="fade-down"
            >
              <div className="pt-2 vis">
                <Button variant="primary" onClick={handleShow}>
                  <i class="bi bi-sliders"></i>
                </Button>

                <Offcanvas show={show} onHide={handleClose}>
                  <Offcanvas.Header closeButton>
                    <Offcanvas.Title>Offcanvas</Offcanvas.Title>
                  </Offcanvas.Header>
                  <Offcanvas.Body>
                    <div>
                      <div className="ca "> order by :</div>
                      <div className="d-flex gap-3">
                        <div className="pt-1">
                          <input
                            type="radio"
                            id="ree1"
                            name="z"
                            className="radio"
                            checked={orderby === "price"}
                            value="price"
                            onChange={(e) => {
                              setBy(e.target.value);
                            }}
                          />
                        </div>
                        <div>
                          <label htmlFor="ree1" className="lab ">
                            price
                          </label>
                        </div>
                      </div>
                      <div className="d-flex gap-3">
                        <div className="pt-1">
                          <input
                            type="radio"
                            id="ree2"
                            name="z"
                            className="radio"
                            value="name"
                            onChange={(e) => {
                              setBy(e.target.value);
                            }}
                          />
                        </div>
                        <div>
                          <label htmlFor="ree2" className="lab">
                            name
                          </label>
                        </div>
                      </div>
                      <div className="d-flex gap-3">
                        <div className="pt-1">
                          <input
                            type="radio"
                            id="ree3"
                            name="z"
                            className="radio"
                            value="created_at"
                            onChange={(e) => {
                              setBy(e.target.value);
                            }}
                          />
                        </div>
                        <div>
                          <label htmlFor="ree3" className="lab">
                            created_at
                          </label>
                        </div>
                      </div>
                      <div className="d-flex gap-3">
                        <div className="pt-1">
                          <input
                            type="radio"
                            id="ree4"
                            name="z"
                            className="radio"
                            value="most_purchased"
                            onChange={(e) => {
                              setBy(e.target.value);
                            }}
                          />
                        </div>
                        <div>
                          <label htmlFor="ree4" className="lab">
                            most_purchased
                          </label>
                        </div>
                      </div>
                    </div>
                    <div className="mb-2 mt-3 pt-4 ca c">Price :</div>
                    <div className="d-flex justify-content-between">
                      <div>min : {from}</div>
                      <div>max : {to}</div>
                    </div>
                    <div className="d-flex align-items-center">
                      <div className="rotate">
                        <input
                          type="range"
                          step={50}
                          min="0"
                          max="2000"
                          value={from}
                          onChange={(e) => {
                            setFrom(e.target.value);
                          }}
                          className="myRange"
                          style={{ "--value": `${from}%` }}
                        />
                      </div>
                      <div className="ro ">
                        <input
                          type="range"
                          step={50}
                          min="2000"
                          max="15000"
                          value={to}
                          onChange={(e) => setTo(e.target.value)}
                          className="myRange"
                          style={{ "--value": `${to}%` }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="ca c mt-3 pt-4">Tybe :</div>
                      <div className="d-flex gap-3">
                        <div>
                          <input
                            type="radio"
                            id="aa"
                            value="1"
                            name="tamkeen"
                            onChange={(e) => {
                              const value = e.target.value;

                              setSelectedCategories((prev) => {
                                if (e.target.checked) {
                                  return [...prev, value]; // إضافة
                                } else {
                                  return prev.filter((item) => item !== value); // حذف
                                }
                              });
                            }}
                          />
                        </div>
                        <div>
                          <label htmlFor="aa">electronics</label>
                        </div>
                      </div>
                      <div className="d-flex gap-3">
                        <div>
                          <input
                            id="bb"
                            type="radio"
                            value="7"
                            name="tamkeen"
                            onChange={(e) => {
                              const value = e.target.value;

                              setSelectedCategories((prev) => {
                                if (e.target.checked) {
                                  return [...prev, value]; // إضافة
                                } else {
                                  return prev.filter((item) => item !== value); // حذف
                                }
                              });
                            }}
                          />
                        </div>
                        <div>
                          <label htmlFor="bb">mobile phone</label>
                        </div>
                      </div>
                      <div className="d-flex gap-3">
                        <div>
                          <input
                            id="xx"
                            type="radio"
                            value="8"
                            name="tamkeen"
                            onChange={(e) => {
                              const value = e.target.value;

                              setSelectedCategories((prev) => {
                                if (e.target.checked) {
                                  return [...prev, value]; // إضافة
                                } else {
                                  return prev.filter((item) => item !== value); // حذف
                                }
                              });
                            }}
                          />
                        </div>
                        <div>
                          <label htmlFor="xx">Chromebooks</label>
                        </div>
                      </div>
                      <div className="d-flex gap-3">
                        <div>
                          <input
                            id="cc"
                            type="radio"
                            value="9"
                            name="tamkeen"
                            onChange={(e) => {
                              const value = e.target.value;

                              setSelectedCategories((prev) => {
                                if (e.target.checked) {
                                  return [...prev, value]; // إضافة
                                } else {
                                  return prev.filter((item) => item !== value); // حذف
                                }
                              });
                            }}
                          />
                        </div>
                        <div>
                          <label htmlFor="cc">MacBook</label>
                        </div>
                      </div>

                      <div className="d-flex gap-3">
                        <div>
                          <input
                            id="ee"
                            type="radio"
                            value="10"
                            name="tamkeen"
                            onChange={(e) => {
                              const value = e.target.value;

                              setSelectedCategories((prev) => {
                                if (e.target.checked) {
                                  return [...prev, value]; // إضافة
                                } else {
                                  return prev.filter((item) => item !== value); // حذف
                                }
                              });
                            }}
                          />
                        </div>
                        <div>
                          <label htmlFor="ee">Cameras</label>
                        </div>
                      </div>
                      <div className="d-flex gap-3">
                        <div>
                          <input
                            id="ff"
                            type="radio"
                            value="11"
                            name="tamkeen"
                            onChange={(e) => {
                              const value = e.target.value;

                              setSelectedCategories((prev) => {
                                if (e.target.checked) {
                                  return [...prev, value]; // إضافة
                                } else {
                                  return prev.filter((item) => item !== value); // حذف
                                }
                              });
                            }}
                          />
                        </div>
                        <div>
                          <label htmlFor="ff">TV</label>
                        </div>
                      </div>
                      <div className="d-flex gap-3">
                        <div>
                          <input
                            id="gg"
                            type="radio"
                            value="12"
                            name="tamkeen"
                            onChange={(e) => {
                              const value = e.target.value;

                              setSelectedCategories((prev) => {
                                if (e.target.checked) {
                                  return [...prev, value]; // إضافة
                                } else {
                                  return prev.filter((item) => item !== value); // حذف
                                }
                              });
                            }}
                          />
                        </div>
                        <div>
                          <label htmlFor="gg">Headphones</label>
                        </div>
                      </div>
                      <div className="d-flex gap-3">
                        <div>
                          <input
                            id="zz"
                            type="radio"
                            value="13"
                            name="tamkeen"
                            onChange={(e) => {
                              const value = e.target.value;

                              setSelectedCategories((prev) => {
                                if (e.target.checked) {
                                  return [...prev, value]; // إضافة
                                } else {
                                  return prev.filter((item) => item !== value); // حذف
                                }
                              });
                            }}
                          />
                        </div>
                        <div>
                          <label htmlFor="zz">desktop computer</label>
                        </div>
                      </div>
                      <div className="d-flex gap-3">
                        <div>
                          <input
                            id="hh"
                            type="radio"
                            value="14"
                            name="tamkeen"
                            onChange={(e) => {
                              const value = e.target.value;

                              setSelectedCategories((prev) => {
                                if (e.target.checked) {
                                  return [...prev, value]; // إضافة
                                } else {
                                  return prev.filter((item) => item !== value); // حذف
                                }
                              });
                            }}
                          />
                        </div>
                        <div>
                          <label htmlFor="hh">Windows PCs</label>
                        </div>
                      </div>
                      <div className="d-flex gap-3">
                        <div>
                          <input
                            id="ii"
                            type="radio"
                            value="15"
                            name="tamkeen"
                            onChange={(e) => {
                              const value = e.target.value;

                              setSelectedCategories((prev) => {
                                if (e.target.checked) {
                                  return [...prev, value]; // إضافة
                                } else {
                                  return prev.filter((item) => item !== value); // حذف
                                }
                              });
                            }}
                          />
                        </div>
                        <div>
                          <label htmlFor="ii">Mac pc</label>
                        </div>
                      </div>
                      <div className="d-flex gap-3">
                        <div>
                          <input
                            id="jj"
                            type="radio"
                            value="16"
                            name="tamkeen"
                            onChange={(e) => {
                              const value = e.target.value;

                              setSelectedCategories((prev) => {
                                if (e.target.checked) {
                                  return [...prev, value]; // إضافة
                                } else {
                                  return prev.filter((item) => item !== value); // حذف
                                }
                              });
                            }}
                          />
                        </div>
                        <div>
                          <label htmlFor="j">Tablets</label>
                        </div>
                      </div>
                      <div className="d-flex gap-3">
                        <div>
                          <input
                            id="kk"
                            type="radio"
                            value="17"
                            name="tamkeen"
                            onChange={(e) => {
                              const value = e.target.value;

                              setSelectedCategories((prev) => {
                                if (e.target.checked) {
                                  return [...prev, value]; // إضافة
                                } else {
                                  return prev.filter((item) => item !== value); // حذف
                                }
                              });
                            }}
                          />
                        </div>
                        <div>
                          <label htmlFor="kk">Gaming Accessories</label>
                        </div>
                      </div>
                      <div className="d-flex gap-3">
                        <div>
                          <input
                            id="ll"
                            type="radio"
                            value="18"
                            name="tamkeen"
                            onChange={(e) => {
                              const value = e.target.value;

                              setSelectedCategories((prev) => {
                                if (e.target.checked) {
                                  return [...prev, value]; // إضافة
                                } else {
                                  return prev.filter((item) => item !== value); // حذف
                                }
                              });
                            }}
                          />
                        </div>
                        <div>
                          <label htmlFor="ll">smartwatches</label>
                        </div>
                      </div>
                    </div>
                  </Offcanvas.Body>
                </Offcanvas>
              </div>

              <div className="d-flex">
                <button
                  className="btn6"
                  onClick={(e) => {
                    setFeature("coll");
                    localStorage.setItem("column", "coll");
                  }}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M8 0H0V8H8V0Z" fill="#1C1C1C" />
                    <path d="M8 10H0V18H8V10Z" fill="#1C1C1C" />
                    <path d="M18 0H10V8H18V0Z" fill="#1C1C1C" />
                    <path d="M18 10H10V18H18V10Z" fill="#1C1C1C" />
                  </svg>
                </button>
                <button
                  className="btn6"
                  onClick={(e) => {
                    setFeature("roww");
                    localStorage.removeItem("column");
                  }}
                >
                  <svg
                    width="18"
                    height="16"
                    viewBox="0 0 18 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M18 4H0V0H18V4ZM18 6H0V10H18V6ZM18 12H0V16H18V12Z"
                      fill="#1C1C1C"
                    />
                  </svg>
                </button>
              </div>
            </div>
            <div className="mb-3 d-flex w-100" data-aos="fade-down">
              <div className="we me-2">
                <input
                  type="text"
                  className="form-control 
                            w-100"
                  placeholder="searching....."
                  onInput={(e) => {
                    setSearch(e.target.value);
                    setSearchh("");
                  }}
                />
              </div>
              <div className="d-flex justify-content-center align-items-center gap-2">
                <label htmlFor="s">Sort:</label>
                <select
                  name=""
                  id="s"
                  className="form-select"
                  onChange={(e) => {
                    setSort(e.target.value);
                  }}
                >
                  <option value="asc" selected>
                    Ascending
                  </option>
                  <option value="desc">Descending</option>
                </select>
              </div>
            </div>

            {products.length !== 0 ? (
              <div className="d-flex flex-wrap gap-3">
                {products.map((pdct, i) => (
                  <Product
                    key={pdct.id}
                    id={pdct.id}
                    name={pdct.name}
                    price={pdct.price}
                    img={pdct.image}
                    desc={pdct.desc}
                    cls={features}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center">not found</div>
            )}

            <div className="d-flex justify-content-between gap-3 mt-5 mb-5">
              <div>
                <button
                  className=" btn btn-secondary"
                  disabled={page === 1}
                  onClick={() => {
                    setPage((prev) => prev - 1);
                  }}
                >
                  <i class="bi bi-chevron-double-left"></i> back
                </button>
              </div>
              <div className="d-flex gap-2 flex-wrap pagi">
                {pages.map((num) => (
                  <button
                    key={num}
                    onClick={() => setPage(num)}
                    className={page === num ? "active" : ""}
                  >
                    {num}
                  </button>
                ))}
              </div>
              <div>
                <button
                  className="btn pevious"
                  disabled={page === lastPage}
                  onClick={() => {
                    setPage((prev) => prev + 1);
                  }}
                >
                  Next <i class="bi bi-chevron-double-right"></i>
                </button>
              </div>
            </div>
          </Col>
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
    </>
  );
};

export default Products;
