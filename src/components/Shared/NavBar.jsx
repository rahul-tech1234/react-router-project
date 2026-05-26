import logo from "../../assets/images/logo.png";
import { FaGithub } from "react-icons/fa";
import MyNavLink from "./MyNavLink";
const NavBar = () => {
    return (
        <div className="shadow">
        <nav className="flex justify-between gap-8 items-center  bg-white py-2 w-10/12 mx-auto">
            <img src={logo} alt="" className="w-12.5" />
            <ul className="flex justify-center items-center gap-4">
                <MyNavLink to={'/'} children={'Home'}></MyNavLink>
                <MyNavLink to={'/apps'} children={'Apps'}></MyNavLink>
                <MyNavLink to={'/installled apps'} children={'Installation'}></MyNavLink>
                <MyNavLink to={'/dashboard'} children={'Dashboard'}></MyNavLink>
                {/* <li>
                    <NavLink to={'/'} 
                    className={({isActive})=>
                    `font-semibold ${isActive?'pb-2 text-purple-500 border-b border-purple-500':''}`}>Home</NavLink>
                </li>
                <li>
                    <NavLink to={'/apps'}
                    className={({isActive})=>`font-semibold ${isActive?'text-purple-500 border-b border-purple-500 pb-2':''}`}>Apps</NavLink>
                </li>
                <li>
                    <NavLink to={'installled apps'}
                    className={({isActive})=>`font-semibold ${isActive?'text-purple-500 border-b border-purple-500 pb-2':''}`}>Installation</NavLink>
                </li> */}
            </ul>
            <div className="flex items-center text-2xl btn bg-purple-500 text-white px-2 pb-1">
            <FaGithub />
            <button className="">Contribute</button>
            </div>
        </nav>
        </div>
    );
};

export default NavBar;