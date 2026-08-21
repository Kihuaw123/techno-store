import { useEffect, useState, useContext, useRef } from "react";
import { CartContext } from "../context/carrito";

function Gallery() {
    //Hook
    const [products, setProducts] = useState([]);
    const searchInputRef = useRef(null); // 1. Creamos la referencia

    useEffect(() => {
        fetch("https://dummyjson.com/products")
            .then((res) => res.json())
            .then((data) => setProducts(data.products))
            
        // 3. Usamos la referencia para hacer focus en el input al cargar la página
        if (searchInputRef.current) {
            searchInputRef.current.focus();
        }
    }, []);

    const [busqueda, setBusqueda] = useState("");
    const productosFiltrados = products.filter((product) =>
        product.title.toLowerCase().includes(busqueda.toLowerCase()));
    const {agregarCarrito} = useContext(CartContext);

    return (
        <div className="mb-10 flex flex-col items-center">
            <input
                ref={searchInputRef} // 2. Asignamos la referencia al input
                type="text"
                placeholder="Buscar productos..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                className="mb-8 w-full max-w-md rounded-lg border border-gray-300 bg-gray-50 p-4 text-sm text-gray-900 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 outline-none"
            />
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 w-full">
                {products
                    .filter((product) =>
                        product.title.toLowerCase().includes(busqueda.toLowerCase())
                    )
                    .map((product) => (
                        <div key={product.id} className="flex flex-col items-center bg-slate-800 p-4 rounded-lg shadow-md">
                            <img className="h-auto max-w-full rounded-lg mb-4" src={product.thumbnail} alt={product.title} />
                            <h2 className="text-lg font-semibold text-center">{product.title}</h2>
                            <h2 className="text-blue-400 font-bold text-center mt-2">${product.price}</h2>
                            <button type="button" onClick={() => agregarCarrito(product)} className="text-white bg-gradient-to-r from-green-400 via-green-500 to-green-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-green-300 dark:focus:ring-green-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">Agregar al carrito</button>
                        </div>
                    ))}
            </div>
        </div>
    );
}

export default Gallery;