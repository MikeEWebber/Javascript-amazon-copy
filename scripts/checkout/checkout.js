
import { renderOrderSummary } from "../checkout/orderSummary.js";
import { renderPaymentSummary } from "./paymentSummary.js";
import { loadProducts, loadProductsFetch } from "../../data/products.js";

// import '../../data/cart-class.js' ; 
// import '../../data/backend-practice.js';

// will run the promise immediately 
// resolve function works like the done function. 
// lets us control when to go to the next step
// new Promise((resolve) => {
//   loadProducts(() =>{
//     resolve();
//   });
// }).then(() => {
//   renderOrderSummary();
//   renderPaymentSummary();
// })

Promise.all([
  loadProductsFetch()
]).then(() => {
  renderOrderSummary();
  renderPaymentSummary();
});


// loadProducts(() => {
//   renderOrderSummary();
//   renderPaymentSummary();
// })




