import { Button, Navbar, NavbarBrand, NavbarCollapse, NavbarLink, NavbarToggle } from "flowbite-react";

export default function Nav() {
  return (
    
    <Navbar fluid rounded className="bg-slate-900 text-white border-b border-slate-800 shadow-md">
      <NavbarBrand href="https://flowbite-react.com">
        <img src="/favicon.svg" className="mr-3 h-6 sm:h-9" alt="Flowbite React Logo" />
        <span className="self-center whitespace-nowrap text-xl font-semibold text-white">
          Flowbite React
        </span>
      </NavbarBrand>
      <div className="flex md:order-2">
        <Button color="blue">Get started</Button>
        <NavbarToggle />
      </div>
      <NavbarCollapse>
        <NavbarLink href="#" active className="text-blue-400 font-bold">
          Home
        </NavbarLink>
        <NavbarLink href="#" className="text-slate-300 hover:text-white">
          About
        </NavbarLink>
        <NavbarLink href="#" className="text-slate-300 hover:text-white">
          Services
        </NavbarLink>
        <NavbarLink href="#" className="text-slate-300 hover:text-white">
          Pricing
        </NavbarLink>
        <NavbarLink href="#" className="text-slate-300 hover:text-white">
          Contact
        </NavbarLink>
      </NavbarCollapse>
    </Navbar>
  );
}
