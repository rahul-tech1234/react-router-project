import { Outlet } from "react-router";
import NavBar from "../components/Shared/NavBar";
import Footer from "../components/Shared/Footer";
const RootLayout = () => {
    return (
        <div>
            <NavBar></NavBar>
            <Outlet></Outlet>
            <Footer></Footer>               
        </div>
    );
};

export default RootLayout;