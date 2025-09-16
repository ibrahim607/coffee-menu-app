import { Link } from "react-router-dom";

const Logo = () => {
  return (
    <div className="logo h-16 w-20 z-20 group">
      <Link to={"/home"} className="block transition-transform duration-300 hover:scale-105">
        <img
          className="logo h-16 w-20 z-20 rounded-lg shadow-md group-hover:shadow-lg group-hover:shadow-camel/20 transition-all duration-300"
          src="/coffeeLogo.png"
          alt="Coffee Logo"
        />
      </Link>
    </div>
  );
};

export default Logo;
