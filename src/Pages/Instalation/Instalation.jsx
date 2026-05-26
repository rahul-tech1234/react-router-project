import { useContext } from "react";
import { InstalledAppContext } from "../../Context/InstalledAppContext";
import { toast } from "react-toastify";

const Instalation = () => {
    const {installedApp,setInstalledApp}=useContext(InstalledAppContext);
     //console.log(installedApp)
     const handleRemove=(app)=>{
        const filter=installedApp.filter(removeApp=>removeApp.id!==app.id);
        setInstalledApp(filter)
        toast.warning(`${app.title} is uninstalled`);
        //console.log(filter);
     }   
    return (
        <div>
            {
                installedApp.length===0?<h1 className="font-extrabold text-6xl text-gray-400 text-center mt-5">Empty</h1>:installedApp.map((app,ind)=>{
                    return <div key={ind} className="flex gap-3 items-center shadow p-4 rounded-md bg-gray-100 w-10/12 mx-auto my-3 justify-between">
                        <div className="flex gap-3 items-center">
                        <img src={app.image} className="rounded-2xl h-30 w-auto" alt="" />
                        <h2 className="font-semibold text-2xl">{app.title}</h2>
                        </div>
                        <button className="btn btn-success" onClick={()=>handleRemove(app)}>Uninstalled</button>
                    </div>
                })
            }
        </div>
    );
};

export default Instalation;