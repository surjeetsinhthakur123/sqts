import { useState } from "react";

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <div className="logo">SparkQue</div>

      <nav className={open ? "nav open" : "nav"}>
        <a href="#home" onClick={() => setOpen(false)}>Home</a>
        <a href="#about" onClick={() => setOpen(false)}>About</a>
        <a href="#services" onClick={() => setOpen(false)}>Services</a>
        <a href="#why" onClick={() => setOpen(false)}>Why Us</a>
        <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
      </nav>

      <div className="menu" onClick={() => setOpen(!open)}>
        ☰
      </div>
    </header>
  );
}

export default Header;
