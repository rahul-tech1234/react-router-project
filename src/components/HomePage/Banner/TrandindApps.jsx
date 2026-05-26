//import { use } from "react";
import AppCard from "../../UI/AppCard";
import { DotLoader } from "react-spinners";
import { Link } from "react-router";
import UseData from "../../../Hooks/UseData";

//const appPromise=fetch('/data.json').then(res=>res.json());
const TrandindApps = () => {
    const {apps,loading}=UseData();
    return (
        <div className="text-center">
            {/* section heading */}
            <div className="mb-8">
                <h2 className="font-bold text-4xl">TrandindApps</h2>
            </div>
            <p className="text-gray-600">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Aperiam explicabo asperiores 
                
            </p>
            {loading ?(<DotLoader />):(
            <div className="grid md:grid-cols-2 lg:grid-cols-3 w-10/12 mx-auto gap-5">
                {
                    apps.slice(0,9).map(app=> {
                        return(
                            <AppCard key={app.id} app={app}></AppCard>
                        );
                    })
                }
            </div>
            )}
            <Link to={'/apps'}>
                <button className="btn bg-purple-500 text-white text-center mt-4">View All</button>
            </Link>
        </div>
    );
};

export default TrandindApps;