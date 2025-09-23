import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

const Header = () => {
  const menuOptions = (
    <>
      <li>
        <Link to="/shop" className="text-[15px] min-[500px]:text-lg" >Shop</Link>
      </li>
      <li>
        <Link className="text-[15px] min-[500px]:text-lg">Services</Link>
      </li>
      <li>
        <a className="text-[15px] min-[500px]:text-lg">About us</a>
      </li>
      <li>
        <a className="text-[15px] min-[500px]:text-lg">Contacts</a>
      </li>
    </>
  );

  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost md:hidden">
            <FontAwesomeIcon icon={faBars} />
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-[#252d36] rounded-box z-1 mt-3 w-50 p-2 shadow"
          >
            {menuOptions}
          </ul>
        </div>
        <Link to="/home" className="btn btn-ghost text-xl md:text-2xl">daisyUI</Link>
      </div>

      {/* Desktop navbar */}
      <div className="navbar-end hidden md:flex">
        <ul className="menu menu-horizontal px-1">
          {menuOptions}
        </ul>
      </div>
    </div>
  );
};

export default Header;
