import "./Hero.css";

const Navbar = () => {
  return (
    <header className="glass-header">
      <div className="brand">YENTHLY DEVOLDER</div>{" "}
      <nav className="nav-pill">
        <a href="#">Services</a> <a href="#">Projects</a> <a href="#">About</a>{" "}
        <a href="#">Contact</a>{" "}
      </nav>{" "}
    </header>
  );
};

export default Navbar;
