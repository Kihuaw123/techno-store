import {useContext} from 'react';
import {CartContext} from '../context/carrito';

export default function Carrito (){
    const{cantidad, agregarCarrito} = useContext(CartContext);
    return(
        <span>🛒{cantidad}</span>
    )
}