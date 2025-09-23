import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars } from "@fortawesome/free-solid-svg-icons";

const Header = () => {
  const menuOptions = (
    <>
      <li>
        <a className="text-lg" >Store</a>
      </li>
      <li>
        <a className="text-lg">Services</a>
      </li>
      <li>
        <a className="text-lg">About us</a>
      </li>
      <li>
        <a className="text-lg">Contacts</a>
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
        <a className="btn btn-ghost text-xl md:text-2xl">daisyUI</a>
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
