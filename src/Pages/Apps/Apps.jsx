import { DotLoader } from "react-spinners";
import AppCard from "../../components/UI/AppCard";
import UseData from "../../Hooks/UseData";
const Apps = () => {
const {apps,loading}=UseData(); 
    return (
        <div className="mt-10">
            <div className="mb-8">
                <h2 className="font-bold text-4xl text-center">Our All Applications</h2>
            </div>
            <p className="text-gray-600 text-center mb-5">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Aperiam explicabo asperiores 
                
            </p>
        {loading ?(<DotLoader />):(
            <div className="grid md:grid-cols-2 lg:grid-cols-3 w-10/12 mx-auto gap-5">
                {
                    apps.map(app=> {
                        return(
                            <AppCard key={app.id} app={app}></AppCard>
                        );
                    })
                }
            </div>
            )}
            </div>
    );
};

export default Apps;