import {  checkOutHandler, closeSideBarHandler, manageInventoryHandler } from "./handlers.js";
import {  addNewProductBtnHandler, createProduct } from "./inventory.js";
import { createRecordHandler, recordGroupHandler } from "./record.js";
import { addNewProductBtn, checkOut, closeSideBar, createRecordForm, manageInventoryBtn, recordGroup,  } from "./selector.js";

const listener = () => {
    manageInventoryBtn.addEventListener("click",manageInventoryHandler);
    closeSideBar.addEventListener("click",closeSideBarHandler);
    addNewProductBtn.addEventListener("click",addNewProductBtnHandler);
    createRecordForm.addEventListener("submit",createRecordHandler);
    recordGroup.addEventListener("click",recordGroupHandler);
    checkOut.addEventListener("click",checkOutHandler);
}
export default listener; 