import { productSideBar } from "./selector.js";


export const manageInventoryHandler = () => {
    // console.log("U click manage Inventory handler"); 
    productSideBar.classList.remove("translate-x-full");
    productSideBar.classList.add("duration-200"); 

}
export const closeSideBarHandler = () => {
    productSideBar.classList.add("translate-x-full","duration-200"); 
}

export const checkOutHandler = () => {
    console.log("u check out"); 
    window.print();
}