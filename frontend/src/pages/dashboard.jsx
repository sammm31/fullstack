
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../components/api";

function Dashboard() {

    const location = useLocation();
    const navigate = useNavigate();

    const [userdata, setUserdata] = useState([]);
    const [count, setCount] = useState(0);
    const [check, setCheck] = useState(false);

    function displaydata() {
        setUserdata(location.state);
        console.log(userdata);
    }

    useEffect(() => {
        console.log(count);
    }, [check]);

    const checkendpoint = async () => {
        const response = await API.get("api/get");
        console.log(response.data);
    };

    useEffect(() => {
        const getdata = async () => {
            try {
                const response = await API.get("/api/users/getusers");

                if (response.data.success === true) {
                    setUserdata(response.data.data);
                } else {
                    console.log(response.data.message);
                }

            } catch (error) {
                console.error(error.response?.data);
            }
        };

        getdata();
    }, []);

    return (
        <div>

            <div>
                {userdata.username} {userdata.password}

                <button onClick={checkendpoint}>
                    Button
                </button>
            </div>

            {/* NAVIGATE TO TASKS */}

            <button
                onClick={() => navigate("/tasks")}
                className="bg-blue-600 text-white px-5 py-2 rounded mt-5"
            >
                View Tasks
            </button>

        </div>
    );
}

export default Dashboard;
