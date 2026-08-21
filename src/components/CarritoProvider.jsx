import { useState } from "react";
import { CartContext } from "../context/carrito";

export default function CarritoProvider({ children }){
    const [cantidad, setCantidad] = useState(0);

    function agregarCarrito(){
        setCantidad(cantidad + 1);
    }

    return(
        <CartContext.Provider value={{ cantidad, agregarCarrito }}>
            {children}
        </CartContext.Provider>
    )
}