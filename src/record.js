import {
  createRecordForm,
  recordGroup,
  recordNetTotal,
  recordRowTemplate,
  recordTax,
  recordTotal,
} from "./selector.js";
import { products } from "./state.js";
import { v4 as uuidv4 } from "uuid";
import Swal from "sweetalert2/dist/sweetalert2.js";

export const createRecordHandler = (event) => {
  event.preventDefault();
  // console.log("U submit form");
  const formData = new FormData(createRecordForm);
  // console.log(formData.get("product_select"));
  // console.log(formData.get("quantity"));

  const currentProduct = products.find(
    ({ id }) => id == formData.get("product_select")
  );


  const isExistedRecord = document.querySelector(`[product-id = '${currentProduct.id}']`);

  if(isExistedRecord === null){
  recordGroup.append(createRecordRow(currentProduct, formData.get("quantity")));

  }else{
    // Swal.fire("already existed!");
    const swalWithBootstrapButtons = Swal.mixin({
    customClass: {
      confirmButton: "btn btn-success",
      cancelButton: "btn btn-danger",
    },
    buttonsStyling: false,
  });
  swalWithBootstrapButtons
    .fire({
      title: `Are you sure to add the quantity to '${currentProduct.name}'`,
      text: "You won't be able to revert this!",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes, please!",
      cancelButtonText: "No!",
      reverseButtons: true,
    })
    .then((result) => {
      if (result.isConfirmed) {
        
        updateRecordQuantity(isExistedRecord, formData.get("quantity"));
        
      }
    });
  }

  createRecordForm.reset();
};
export const createRecordRow = ({ id, name, price }, quantity) => {
  const recordRow = recordRowTemplate.content.cloneNode(true);
  const recordProductName = recordRow.querySelector(".record-product-name");
  const recordProductPrice = recordRow.querySelector(".record-product-price");
  const recordQuantity = recordRow.querySelector(".record-quantity");
  const recordCost = recordRow.querySelector(".record-cost");
  const currentRecordRow = recordRow.querySelector(".record-row");

  currentRecordRow.setAttribute("product-id", id);
  currentRecordRow.setAttribute("id", uuidv4());

  recordProductName.innerText = name;
  recordProductPrice.innerText = price;
  recordQuantity.innerText = quantity;
  recordCost.innerText = price * quantity;

  return recordRow;
};

export const calcRecordCostTotal = () => {
  let total = 0;
  recordGroup
    .querySelectorAll(".record-cost")
    .forEach((el) => (total += parseFloat(el.innerText)));
  return total;
};

export const calcTax = (amount, percentage = 5) => (amount / 100) * percentage;

export const removeRecord = (rowId) => {
  const swalWithBootstrapButtons = Swal.mixin({
    customClass: {
      confirmButton: "btn btn-success",
      cancelButton: "btn btn-danger",
    },
    buttonsStyling: false,
  });
  swalWithBootstrapButtons
    .fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "No, cancel!",
      reverseButtons: true,
    })
    .then((result) => {
      if (result.isConfirmed) {
        document.getElementById(rowId)?.remove();

        swalWithBootstrapButtons.fire({
          title: "Deleted!",
          text: "Your file has been deleted.",
          icon: "success",
        });
      } else if (
        /* Read more about handling dismissals below */
        result.dismiss === Swal.DismissReason.cancel
      ) {
        swalWithBootstrapButtons.fire({
          title: "Cancelled",
          text: "Your imaginary file is safe :)",
          icon: "error",
        });
      }
    });
};

export const updateRecordQuantity = (rowId, newQuantity) => {
  const recordProductPrice = rowId.querySelector(".record-product-price");
  const recordQuantity = rowId.querySelector(".record-quantity");
  const recordCost = rowId.querySelector(".record-cost"); 

  if(newQuantity == 1 || recordQuantity.innerText > 1){
   recordQuantity.innerText = parseInt(recordQuantity.innerText) + parseInt(newQuantity);
  recordCost.innerText = recordProductPrice.innerText * recordQuantity.innerText; 
 }
}

export const recordGroupHandler = (event) => {
  if (event.target.classList.contains("remove-record")) {
    const currentRecordRow = event.target.closest(".record-row");
    removeRecord(currentRecordRow.id);
  }else if(event.target.classList.contains("quantity-add")){
    // console.log("u add");
    const currentRecordRow = event.target.closest(".record-row");
    updateRecordQuantity(currentRecordRow,1);
  }else if(event.target.classList.contains("quantity-sub")){
    // console.log("u sub");
    const currentRecordRow = event.target.closest(".record-row");
    updateRecordQuantity(currentRecordRow,-1);
  }
};

export const recordGroupObserver = () => {
  const observerOptions = {
    childList: true,
    subtree: true,
  };

  const updateTotal = () => {
    const total = calcRecordCostTotal();
    const tax = calcTax(total);
    const netTotal = total + tax;

    recordTotal.innerText = total;
    recordTax.innerText = tax;
    recordNetTotal.innerText = netTotal;
  };

  const observer = new MutationObserver(updateTotal);
  observer.observe(recordGroup, observerOptions);
};
