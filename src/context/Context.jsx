import { createContext, useContext, useState } from "react";
import { APIS } from "../services/Services";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { NavLink } from "react-router-dom";
const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const token = localStorage.getItem("token");
  const [searchh, setSearchh] = useState("");

  /****** favourite ******/

  const [favourites, setFavourites] = useState([]);

  const addFavourite = (id) => {
    fetch(`${APIS.baseUrl}${APIS.endPoints.favorite}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ product_id: id }),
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
        setFavourites((prev) => [...prev, data.data]);
      })
      .catch((err) => {
        toast.error(err.message);
      })
      .finally(() => {
        toast.success("success");
      });
  };

  const removeFavourite = (id) => {
    fetch(`${APIS.baseUrl}${APIS.endPoints.favorite}/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    })
      .then((res) => {
        if (!res.ok) {
          return res.json().then((serverError) => {
            throw new Error(serverError.message);
          });
        }
        return res.json();
      })
      .then(() => {
        setFavourites((prev) => prev.filter((f) => f.product?.id !== id));

        toast.success("Removed");
      })
      .catch((err) => {
        toast.error(err.message);
      });
  };

  const [loading, setLoading] = useState(false);

  const fetchFavourites = () => {
    fetch(`${APIS.baseUrl}${APIS.endPoints.favorite}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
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
        setFavourites(data.data);
        setLoading(true);
      });
  };

  /*********************** profile **********************/

  const [formm, setFormm] = useState({
    name: "",
    number: "",
    email: "",
    src: "",
  });

  const fetchProfile = () => {
    fetch(`${APIS.baseUrl}${APIS.endPoints.profile}`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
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
        setFormm({
          name: data.data.user.name,
          number: data.data.user.phone,
          src: data.data.user.image,
          email: data.data.user.email,
        });
      });
  };

  /*********************** cart **********************/

  const [cart, setCart] = useState([]);

  const fetchCart = () => {
    fetch(`${APIS.baseUrl}${APIS.endPoints.cart}`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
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
        setCart(data.data);
        console.log("cart" , data)
      });
  };
  /************************* add to cart ***********************/

  const [loadingId, setLoadingId] = useState(null);
  const addCart = (id) => {
    const exist = cart.find((item) => item.product.id === id);

    const quantityToSend = exist ? exist.quantity + 1 : 1;
    setLoadingId(id);

    fetch(`${APIS.baseUrl}${APIS.endPoints.cart}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        product_id: id,
        quantity: quantityToSend,
      }),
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
        toast.success("added successfuly");

        if (exist) {
          setCart((prev) =>
            prev.map((item) =>
              item.product.id === id
                ? { ...item, quantity: quantityToSend }
                : item,
            ),
          );
        } else {
          setCart((prev) => [...prev, data.data]);
        }
      })
      .catch((err) => {
        toast.error(err.message);
      })
      .finally(() => {
        setLoadingId(null);
      });
  };

  /*************** minus card *************/

  const minusCart = (id) => {
    const exist = cart.find((item) => item.product.id === id);

    const quantityToSend = exist ? exist.quantity - 1 : 1;

    fetch(`${APIS.baseUrl}${APIS.endPoints.cart}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        product_id: id,
        quantity: quantityToSend,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        toast.success("success");

        if (exist) {
          setCart((prev) =>
            prev.map((item) =>
              item.product.id === id
                ? { ...item, quantity: quantityToSend }
                : item,
            ),
          );
        } else {
          setCart((prev) => [...prev, data.data]);
        }
      });
  };

  /********* remove cart *********/

  const removeCart = (id) => {
    fetch(`${APIS.baseUrl}${APIS.endPoints.cart}/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    })
      .then((res) => {
        if (!res.ok) {
          return res.json().then((serverError) => {
            throw new Error(serverError.message);
          });
        }
        return res.json();
      })
      .then(() => {
        setCart((prev) => prev.filter((f) => f.id !== id));
        toast.success("Removed");
      })
      .catch((err) => {
        toast.error(err.message);
      });
  };
  /******************** post order *******************/

  const [orderr, setOrderr] = useState({
    note: "",
    payment: "CASH",
  });

  const order = () => {
    return fetch(`${APIS.baseUrl}${APIS.endPoints.order}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        note: orderr.note,
        payment_type: orderr.payment,
        address_id: 1,
        coupon_code: "c2026",
      }),
    }).then((res) => {
      console.log(res);
      if (!res.ok) {
        return res.json().then((serverError) => {
          throw new Error(serverError.message);
        });
      }
      return res.json();
    });
  };

  /********************************* fetch order ***********************************/
  const [F_order, setF_order] = useState([]);
  const [cancelId, setCancelid] = useState([]);
  const [loading3, setLoading3] = useState(false);
  const fetchOrder = () => {
    setLoading3(true);
    return fetch(`${APIS.baseUrl}${APIS.endPoints.order}`, {
      method: "get",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    })
      .then((res) => {
        console.log(res);
        if (!res.ok) {
          return res.json().then((serverError) => {
            throw new Error(serverError.message);
          });
        }
        return res.json();
      })
      .then((data) => {
        console.log("orders", data);
        setF_order(data.data);
        setCancelid(data.data.map((order) => order.id));
        setLoading3(false);
      });
  };

  /****************** cancel order *******************/
  const cancelOrder = (id) => {
    fetch(`${APIS.baseUrl}${APIS.endPoints.order}/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        comment: "reason",
      }),
    })
      .then((res) => {
        console.log(res);
        if (!res.ok) {
          return res.json().then((serverError) => {
            throw new Error(serverError.message);
          });
        }
        return res.json();
      })
      .then((data) => {
        console.log("cancel success", data);

        setF_order((prev) => prev.filter((order) => order.id !== id));
      });
  };

  /*****************  ***************/

  return (
    <AppContext.Provider
      value={{
        orderr,
        order,
        cart,
        formm,
        loading,
        loadingId,
        loading3,
        favourites,
        F_order,
        searchh,
        setSearchh,
        token,
        addFavourite,
        setOrderr,
        removeFavourite,
        fetchFavourites,
        fetchProfile,
        fetchCart,
        addCart,
        removeCart,
        setCart,
        minusCart,
        fetchOrder,
        cancelOrder,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
