import { Button, Navbar, NavbarBrand, NavbarCollapse, NavbarLink, NavbarToggle } from "flowbite-react";
import { NavLink } from "react-router-dom";
import Carrito from "./Carrito";
export default function Nav() {
  return (
    
    <Navbar fluid rounded className="bg-slate-900 text-white border-b border-slate-800 shadow-md">
      <NavbarBrand href="https://flowbite-react.com">
        <img src="./imgs/realidad-aumentada.png" className="mr-3 h-6 sm:h-9" alt="Flowbite React Logo" />
        <span className="self-center whitespace-nowrap text-xl font-semibold text-white">
          Techno Store
        </span>
      </NavbarBrand>
      <div className="flex md:order-2">
        <Button color="blue">Get started</Button>
        <NavbarToggle />
      </div>
      <NavbarCollapse>
        <NavbarLink as={NavLink} to="/" active>
          Home
        </NavbarLink>
        <NavbarLink as={NavLink} to="about" active>
          About
        </NavbarLink>
        <NavbarLink as={NavLink} to="/products" className="text-slate-300 hover:text-white">
          Productos
        </NavbarLink>
        <NavbarLink href="#" className="text-slate-300 hover:text-white">
          Registro
        </NavbarLink>
        <NavbarLink href="#" className="text-slate-300 hover:text-white">
          Contacto
        </NavbarLink>
        <NavbarLink href="#" className="text-slate-300 hover:text-white">
          <span className="text-2xl"><Carrito /></span>
        </NavbarLink>
      </NavbarCollapse>
    </Navbar>
  );
}