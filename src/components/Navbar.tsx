import { NavLink } from "react-router-dom";
export default function Navbar() {
  const navLinks = [
    { lable: "Home", to: "/" },
    { lable: "Plans", to: "/plans" },
    { lable: "Contact", to: "/contact" },
  ];
  return (
    <nav className="flex gap-6">
      {navLinks.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          end={link.to === "/"}
          className={({ isActive }) =>
            isActive ? "font-semibold text-primary" : "text-muted-foreground "
          }
        >
          {link.lable}
        </NavLink>
      ))}
    </nav>
  );
}
