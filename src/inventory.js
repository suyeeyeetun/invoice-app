import {
  productGroup,
  newProductName,
  newProductPrice,
  productCardTemplate,
  productSelect,
} from "./selector";
import { v4 as uuidv4 } from "uuid";
import { products } from "./state.js";

export const addNewProductBtnHandler = () => {
  // console.log("add new button");
  const createId = uuidv4();

  productGroup.append(
    createProduct(createId, newProductName.value, newProductPrice.valueAsNumber)
  );
  productSelect.append(new Option(`${newProductName.value} - ${newProductPrice.valueAsNumber}`, createId));
  products.push({
    id: createId,
    name: newProductName.value,
    price: newProductPrice.valueAsNumber,
  });
  newProductName.value = "";
  newProductPrice.value = "";
};

export const productRender = (products) => {
  products.forEach(({ id, name, price }) =>{
    productGroup.append(createProduct(id, name, price));
    productSelect.append(new Option(`${name} - ${price}`,id));
  }
  );
};

export const createProduct = (id, name, price) => {
  const productCard = productCardTemplate.content.cloneNode(true);
  const productName = productCard.querySelector(".product-name");
  const productPrice = productCard.querySelector(".product-price");
  const currentProductCard = productCard.querySelector(".product-card");
  // name = newProductName.value;
  // price = newProductPrice.valueAsNumber;
  productName.innerText = name;
  productPrice.innerText = price;
  currentProductCard.id = id;

  // console.log(productCard);
  return productCard;
};
