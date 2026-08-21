import { useReducer, useCallback } from "react";
import { CartContext } from "../context/carrito";


const initialState = { cantidad: 0 };

function cartReducer(state, action) {
  switch (action.type) {
    case "INCREMENTAR":
      return { cantidad: state.cantidad + 1 };
    case "DECREMENTAR":
      return { cantidad: Math.max(0, state.cantidad - 1) }; // Evita números negativos
    case "RESETEAR":
      return { cantidad: 0 };
    default:
      throw new Error(`Acción no soportada: ${action.type}`);
  }
}

export default function CarritoProvider({ children }) {
  // 2. Usamos el reducer como estado principal
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // 3. Funciones para manipular el estado
  const agregarCarrito = useCallback(() => {
    dispatch({ type: "INCREMENTAR" });
  }, []);

  const quitarDelCarrito = useCallback(() => {
    dispatch({ type: "DECREMENTAR" });
  }, []);

  return (
    <CartContext.Provider 
      value={{ 
        cantidad: state.cantidad, 
        agregarCarrito, 
        quitarDelCarrito 
      }}
    >
      {children}
    </CartContext.Provider>
  );
}