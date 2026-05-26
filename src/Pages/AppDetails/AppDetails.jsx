import { useParams } from "react-router";
import UseData from "../../Hooks/UseData";
import { useContext } from "react";
import { InstalledAppContext } from "../../Context/InstalledAppContext";
import { toast } from "react-toastify";
const AppDetails = () => {
    const {id}=useParams();
    const {apps,loading}=UseData();
     const find=apps.find(app=> app.id == id);
     const {installedApp,setInstalledApp}=useContext(InstalledAppContext);
     //console.log(installedApp)
if (loading) {
    <h2>loading....</h2>
}
const handleAppInstalled=()=>{
    setInstalledApp([...installedApp,find]);
     toast.success(`${find.companyName} Installed`);

}
    return (
        <div className="w-10/12 mx-auto flex mt-3 gap-10 items-center">
            <img src={find?.image} alt="" className="h-50 rounded-2xl"/>
            <div className="text-gray-500 space-y-3">           
                <h2>{find?.title}</h2>
                <p>Devoloped By: {find?.companyName}</p>
                <button className="btn bg-purple-500" onClick={handleAppInstalled}>Installed Now</button>
            </div>
        </div>
 
    );
    }


export default AppDetails;