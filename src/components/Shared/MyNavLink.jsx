import { NavLink } from "react-router";
const MyNavLink = ({to,children}) => {
    return (
        <li>
                    <NavLink to={to} 
                    className={({isActive})=>
                    `font-semibold ${isActive?'pb-2 text-purple-500 border-b border-purple-500':''}`}>{children}</NavLink>
                </li>
    );
};

export default MyNavLink;