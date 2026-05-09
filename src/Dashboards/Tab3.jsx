import React, { useState, useEffect } from "react";
import Pdcts from "./pdcts";
import { Col, Container, Row } from "react-bootstrap";
import { APIS } from "../services/Services";
import { toast } from "react-toastify";
import { useApp } from "../context/Context";
import { Modal, Button } from "react-bootstrap";
import { Accordion } from "react-bootstrap";
import Spinner from 'react-bootstrap/Spinner';

const Tab3 = () => {
  const { token  } = useApp();
  const [products, setProducts] = useState([]);
  const [productss, setProductss] = useState([]);
  const [features, setFeature] = useState("roww");
  const [from, setFrom] = useState(0);
  const [to, setTo] = useState(5000);
  const [orderby, setBy] = useState("price");
  const [search, setSearch] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [sort, setSort] = useState("asc");
  const [loading, setLoading] = useState(true);
  const [loading2, setLoading2] = useState(true);
  const [page, setPage] = useState(1);
  const [mine, setMine] = useState(1);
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

  params.set("mine", 1);

  useEffect(() => {
    fetch(
      `${APIS.baseUrl}${APIS.endPoints.product}?order_by=${orderby}&order=${sort}&price_from=${from}&price_to=${to}&search=${search}&${params.toString()}&page=${page}&${params.toString()}`,{
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      }
      
    )
      .then((res) => {
        if (!res.ok) {
          throw new Error("Error loading file");
        }
        return res.json();
      })
      .then((data) => {
        console.log("user:", data);
        setProducts(data.data);
        
        setProductss(data);
        setLoading(false);
        setLastPage(data.meta.last_page);
      })
      .catch((err) => console.log("ERROR:", err));
    if (localStorage.getItem("column")) {
      setFeature("coll");
    }
  }, [orderby, from, search, sort, to, selectedCategories, page, searchh , mine]);

  //      if(loading === true){
  //     return <Loading/>
  // }

  const [prodct, setProdct] = useState({
    name: "",
    description: "",
    price: "",
    category_id: "",
    image: null,
  });

  const [pdcts, setPdcts] = useState([]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setProdct({
      ...prodct,
      [name]: files ? files[0] : value,
    });
  };

  const addProduct = () => {
    const dataToSend = new FormData();
    dataToSend.append("name", prodct.name);
    dataToSend.append("description", prodct.description);
    dataToSend.append("price", prodct.price);
    dataToSend.append("category_id", prodct.category_id);
    dataToSend.append("image", prodct.image);
    setLoading2(false)
    fetch(`${APIS.baseUrl}/product`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Accept-Language": "ar",
        Authorization: `Bearer ${token}`,
      },
      body: dataToSend,
    })
      .then((res) => {
        if (!res.ok) {
          return res.json().then((serverError) => {
            throw new Error(serverError.message);
          });
        }
        return res.json();
      })
      .then((data) => {
        toast.success("Product added successfully");
        setShow(false);

        setPdcts((prev) => [...prev, { ...data.data }]);

        setProdct({
          name: "",
          description: "",
          price: "",
          category_id: "",
          image: null,
        });
      })
      .catch((err) => {
        toast.error(err.message);
        setShow(true);
      })
      .finally(()=>{
        setLoading2(true)
      })
  };

  return (
    <Container>
      <Row>
        <Col lg={3} className="pt-4">
          <div className="panel add-panel">
            <button className="btn12 mb-4" onClick={handleShow}>
              <i className="bi bi-plus-lg"></i> Add Product
            </button>
            <Modal show={show} onHide={handleClose} centered size="lg">
              <Modal.Header closeButton>
                <Modal.Title>Add New Product</Modal.Title>
              </Modal.Header>

              <Modal.Body>
                <form onSubmit={(e) => e.preventDefault()}>
                  <div className="form-group mb-3">
                    <label>Product Name</label>
                    <input
                      type="text"
                      name="name"
                      value={prodct.name}
                      onChange={handleChange}
                      className="form-control"
                      placeholder="Ex: Wireless Headphones"
                      required
                    />
                  </div>

                  <div className="form-group mb-3">
                    <label>Description</label>
                    <textarea
                      name="description"
                      value={prodct.description}
                      onChange={handleChange}
                      className="form-control"
                      placeholder="Write description..."
                      required
                    ></textarea>
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label>Price</label>
                      <input
                        type="number"
                        name="price"
                        value={prodct.price}
                        onChange={handleChange}
                        className="form-control"
                        placeholder="0.00"
                        required
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label>Category</label>
                      <select
                        name="category_id"
                        value={prodct.category_id}
                        onChange={handleChange}
                        className="form-control"
                        required
                      >
                        <option value="">Select</option>
                        <option value="1">Electronics</option>
                        <option value="7">Mobiles</option>
                        <option value="3">Home</option>
                        <option value="4">Accessories</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group mb-3">
                    <label>Product Image</label>
                    <input
                      type="file"
                      name="image"
                      onChange={handleChange}
                      className="form-control"
                      required
                    />
                  </div>
                </form>
              </Modal.Body>

              <Modal.Footer>
               
                <Button
                  className="btn12"
                  onClick={() => {
                    addProduct();
                  }}
                >
                 {!loading2
                 ?
                  <Spinner animation="border" role="status">
                  <span className="visually-hidden">Loading...</span>
                </Spinner>
                 :
                  "Add"
                 }
                </Button>
                <Button
                  className="w-100"
                  variant="secondary"
                  onClick={handleClose}
                >
                  Close
                </Button>
              </Modal.Footer>
            </Modal>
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
          </div>
        </Col>
        <Col lg={9}>
          <div className="dashboard-wrapper">
            <div className="panel products-panel">
              <h3 className="panel-title">Products</h3>
              <div className="mb-3 d-flex w-100">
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
              <Container>
                <Row>
                  {products.map((pdct, i) => (
                    <Pdcts
                      key={pdct.id}
                      id={pdct.id}
                      name={pdct.name}
                      price={pdct.price}
                      img={pdct.image}
                      desc={pdct.desc}
                      cls={features}
                      products={products}
                      setProducts={setProducts}
                    />
                  ))}
                </Row>
              </Container>
              <div className="products-grid"></div>
            </div>
          </div>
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
  );
};

export default Tab3;
