
import { renderOrderSummary } from "../checkout/orderSummary.js";
import { renderPaymentSummary } from "./paymentSummary.js";
import { loadProducts, loadProductsFetch } from "../../data/products.js";

// async returns a promise. Async lets us use await
async function loadPage(){
  try{
    await loadProductsFetch();
  } catch(error) {
    console.log('Really unexpected error, please try again later');
  }
  
  renderOrderSummary();
  renderPaymentSummary();

}

loadPage();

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

// Promise.all([
//   loadProductsFetch()
// ]).then(() => {
//   renderOrderSummary();
//   renderPaymentSummary();
// });


// loadProducts(() => {
//   renderOrderSummary();
//   renderPaymentSummary();
// })




