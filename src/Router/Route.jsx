import { createBrowserRouter } from "react-router";
import RootLayout from "../Layout/RootLayout";
import HomePage from "../Pages/HomePage/HomePage";
import Apps from "../Pages/Apps/Apps";
import Instalation from "../Pages/Instalation/Instalation";
import NotFoundPage from "../Pages/NotFoundPage/NotFoundPage";
import AppDetails from "../Pages/AppDetails/AppDetails";
import DashBoard from "../Pages/Dashboard/DashBoard";
const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout></RootLayout>,
    children:[
      {
        //path:'/',
        index: true,
        element:<HomePage></HomePage>,
        loader: () => fetch('/data.json'),
      },
      {
        path:'/apps',
        element:<Apps></Apps>,
      },
      {
        path: '/apps/:id',
        element: <AppDetails></AppDetails>,
      },
      {
        path:'/installled apps',
        element:<Instalation></Instalation>
      },
      {
        path:'/dashboard',
        element:<DashBoard></DashBoard>

      }
    ],
    errorElement:<NotFoundPage></NotFoundPage>
  }
  
])
export default router