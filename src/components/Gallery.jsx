import { useEffect, useContext, useRef, useReducer } from "react";
import { CartContext } from "../context/carrito";

// 1. Definimos el estado inicial
const initialState = {
    products: [],
    busqueda: ""
};

// 2. Definimos la función reducer para manejar las acciones
function galleryReducer(state, action) {
    switch (action.type) {
        case "SET_PRODUCTS":
            return { ...state, products: action.payload };
        case "SET_BUSQUEDA":
            return { ...state, busqueda: action.payload };
        default:
            return state;
    }
}

function Gallery() {
    // 3. Reemplazamos useState por useReducer
    const [state, dispatch] = useReducer(galleryReducer, initialState);
    const { products, busqueda } = state; 

    const searchInputRef = useRef(null);
    const { agregarCarrito } = useContext(CartContext);

    useEffect(() => {
    fetch("https://dummyjson.com/products")
        .then((res) => res.json())
        .then((data) => dispatch({ type: "SET_PRODUCTS", payload: data.products }))
        .catch((error) => console.error("Error al cargar productos:", error));
        
    if (searchInputRef.current) {
        searchInputRef.current.focus();
    }
}, []);

    // 5. Filtramos usando los valores del estado del reducer
    const productosFiltrados = products.filter((product) =>
        product.title.toLowerCase().includes(busqueda.toLowerCase())
    );

    return (
        <div className="mb-10 flex flex-col items-center">
            <input
                ref={searchInputRef} 
                type="text"
                placeholder="Buscar productos..."
                value={busqueda}
                // 6. Despachamos la búsqueda en tiempo real
                onChange={(e) => dispatch({ type: "SET_BUSQUEDA", payload: e.target.value })}
                className="mb-8 w-full max-w-md rounded-lg border border-gray-300 bg-gray-50 p-4 text-sm text-gray-900 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 outline-none"
            />
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 w-full">
                {/* 7. Usamos la constante ya filtrada para renderizar directamente */}
                {productosFiltrados.map((product) => (
                    <div key={product.id} className="flex flex-col items-center bg-slate-800 p-4 rounded-lg shadow-md">
                        <img className="h-auto max-w-full rounded-lg mb-4" src={product.thumbnail} alt={product.title} />
                        <h2 className="text-lg font-semibold text-center">{product.title}</h2>
                        <h2 className="text-blue-400 font-bold text-center mt-2">${product.price}</h2>
                        <button 
                            type="button" 
                            onClick={() => agregarCarrito(product)} 
                            className="text-white bg-gradient-to-r from-green-400 via-green-500 to-green-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-green-300 dark:focus:ring-green-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2"
                        >
                            Agregar al carrito
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Gallery;

