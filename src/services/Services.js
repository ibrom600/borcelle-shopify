export const APIS = {
  baseUrl: import.meta.env.VITE_API_BASE_URL || "https://training.tamkeen-dev.com/tamkeenstore/public/api",
  productUrl : "https://dummyjson.com/products",
  
  endPoints: {
    loginPath: "/login",
    registerPath: "/register",
    profile : "/customer",
    resend : "/resend",
    verify : "/verify",
    customer : "/customer",
    product : "/product",
    cart : "/cart",
    favorite : "/favorite",
    order : "/order"
  }
};