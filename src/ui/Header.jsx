import Logo from "./Logo";
import Nav from "./Nav";

const Header = () => {
  return (
    <header className="bg-gray-nav-bg/80 backdrop-blur-custom flex sticky top-0 z-20 mx-auto w-full items-center px-4 py-3 border-b border-camel/20 shadow-lg">
      {/* Logo on the left */}
      <div className="flex-1">
        <Logo />
      </div>
      {/* Nav component on the right */}
      <Nav />
    </header>
  );
};

export default Header;
