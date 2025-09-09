import React from "react";
import { Link,} from "react-router-dom";
import { toast } from "react-toastify";

function Navbar(props) {

  let isLogin = props.isLogin;
  let setisLogin = props.setisLogin;
  
  function LogoutHandler(){
    setisLogin(!isLogin);
     toast.success('Logout successful!');
    
  }
  return (
    <div className="px-1 py-2 flex justify-evenly  items-center bg-[#1a2d63]">
      <div>
        <Link to="/" className="text-2xl px-1 py-1 text-white">
          Study points
        </Link>
      </div>
      <div className="text-white">
        <nav>
          <ul className="flex gap-3">
            {[
              { item: "Home", goto: "/" },
              { item: "About", goto: "/about" },
              { item: "About", goto: "/contact" },
            ].map((link, index) => {
              return (
                <li className="text-blaack" key={index}>
                  {" "}
                  <Link to={link.goto}>{link.item}</Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {
        !isLogin && <div className="flex gap-3">
        {
          [
            { item: "Login", goto: "/login" },
            { item: "Singup", goto: "/singup" }, // fixed typo from "Singup"
          ].map((link, index) => (
            <Link
              key={index}
              to={link.goto}
              className="bg-gray-500 text-white px-2 py-1 rounded"
            >
              {link.item}
            </Link>
          ))}
      </div>

      }
      {  isLogin && 
              <div className="flex gap-3">
        {
          [
            { item: "Logout", goto: "/",customclick:LogoutHandler},
            { item: "Dashbord", goto: "/dashbord" }, // fixed typo from "Singup"
          ].map((link, index) => (
           
             link.customclick ?( <Link
              key={index}
              to={link.goto}
              onClick={link.customclick}
              className="bg-gray-500 text-white px-2 py-1 rounded"
            >
              {link.item}
            </Link>): <Link
              key={index}
              to={link.goto}
              className="bg-gray-500 text-white px-2 py-1 rounded"
            >
              {link.item}
            </Link>
           
          ))}
      </div>

      }
    </div>
  );
}

export default Navbar;
