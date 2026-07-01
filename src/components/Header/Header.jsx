import Top from "./Top";
import NavbarComponent from "./NavbarComponent";
import Middle from "./Middle";
import { useState } from "react";
import { useCart } from "../../context/CartContext";
import CartDrawer from "../CartDrawer";


const Header = () => {
    //PRODUIT FINAL

    const { count } = useCart();
    const [open, setOpen] = useState(false);

    return (
        <>
          
            <Top />
            <Middle />
            <NavbarComponent/>
            <CartDrawer open={open} onClose={() => setOpen(false)} />
         
        </>
    );
};

export default Header;