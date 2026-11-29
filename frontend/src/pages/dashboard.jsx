import {useEffect ,useState } from "react";
import { useLocation } from "react-router-dom";
import API from "../components/app";

function Dashboard() {
    const location = useLocation();
    const[userdata, setUserdata] = useState("");
    const[count,setCount]= useState(0);
    const[check,setCheck]=useState(false);

    {/*function displaydata(){
        setUserdata(location.state);
        console.log(userdata)
    }  */}
    useEffect(()=>{
        console.log(count)
    },[check])

    const checkendpoint =async()=>{
        const response = await API.get("api/get");
        console.log(response.data)
    }

    return ( 
        <>
           {/*} <button onClick={()=>setCount(count+1)}>button</button>
            <button onClick={()=>setCheck(true)}>button1</button>*/}
            return ( 
        <>
           
            <div>
            <>{userdata.username} {userdata.password}</>
            <button onClick={checkendpoint}> Button</button>
            </div>
        </>
     );
        </>
     );
}

export default Dashboard;