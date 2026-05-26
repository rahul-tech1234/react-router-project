import { useState } from "react";
import { InstalledAppContext } from "./InstalledAppContext";
const InstalledAppProvider = ({children}) => {
    const [installedApp,setInstalledApp]=useState([]);
    const data={
        installedApp,
        setInstalledApp,
    }
    return (
        <InstalledAppContext.Provider value={data}>{children}</InstalledAppContext.Provider>
    );
};

export default InstalledAppProvider;