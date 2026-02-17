import { productRender } from "./inventory.js";
import { products } from "./state.js";

const initialRender = () => {
  //open project side bar
//   productSideBar.classList.remove("translate-x-full");

  productRender(products);
};
export default initialRender;
