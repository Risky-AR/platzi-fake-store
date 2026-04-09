import {
  Avatar,
  Dropdown,
  DropdownDivider,
  DropdownHeader,
  DropdownItem,
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarLink,
  NavbarToggle,
  Button
} from "flowbite-react";
import { Link, useNavigate } from "react-router-dom"
import imgLogo from "../assets/logo.png"
import { FcPaid } from "react-icons/fc";
import { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { CartContext } from "../contexts/CartContext";
import { Badge } from "flowbite-react";




export default function NavbarComponent(){
const {isLogin, logout} = useContext(AuthContext);
const {cart} = useContext(CartContext);

const navigate = useNavigate();
function handleLogout(){
  //
  logout();
  //
  navigate("/login");
}
    return(
<Navbar fluid className="p-5 text-white">
    <NavbarBrand href="https://flowbite-react.com">
        <img src={imgLogo} className="mr-3 h-6 sm:h-9" alt="Flowbite React Logo" />
        <span className="self-center whitespace-nowrap text-xl font-semibold dark:text-white">Platzi Fake Store</span>
      </NavbarBrand>
       <NavbarCollapse>
        <Navbar>
          <Link to="/">Dashboard</Link>
        </Navbar>
        <Navbar>About</Navbar>
        <Navbar><Link to="/profile">Profile</Link></Navbar>
        <Navbar>Contact</Navbar>
      </NavbarCollapse>
      <div className="flex md:order-2">
       <Link to="/cart">
         <Badge color="failure" className="rounded-full absolute top-4 right-4xl">{cart.length}</Badge>
        <FcPaid className="text-4x1 me-3 size-8" />
        </Link>
        <Dropdown
          arrowIcon={false}
          inline
          label={
            <Avatar alt="User settings" img="https://i.imgur.com/LDOO4Qs.jpg" rounded />
          }
        >
          <DropdownHeader>
            <span className="block text-sm">Jhon</span>
            <span className="block truncate text-sm font-medium">john@mail.com</span>
          </DropdownHeader>
          <DropdownItem>
            <Link to="/">Dashboard</Link>
          </DropdownItem>
          <DropdownItem>
            <Link to="/studycase">StudyCase</Link>
          </DropdownItem>
          <DropdownItem>
            <Link to="/profile">Profile</Link>
          </DropdownItem>
          <DropdownItem>Earnings</DropdownItem>
          <DropdownDivider />
          <DropdownItem>Sign out</DropdownItem>
        </Dropdown>
        {
          isLogin != null && (
            <Button color = "red" className="ms-3" onClick={handleLogout}>Logout</Button>
          )
        }
        <NavbarToggle />
      </div>
  </Navbar>
    )
} 