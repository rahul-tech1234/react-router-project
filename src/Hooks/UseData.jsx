import { useEffect, useState } from "react";
const UseData = () => {
    const [loading,setLoading]=useState(true);
        const [apps,setApps]=useState([]);
        useEffect(()=>{
            const fetchData=async ()=>{
                const res=await fetch('/data.json');
                const data=await res.json();
                //console.log(data);
                setApps(data);
                setLoading(false);
            };
            fetchData();
        },[]);
    return (
        {apps,loading}
    );
};

export default UseData;