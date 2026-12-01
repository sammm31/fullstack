import { useEffect, useState } from "react";
import API from "../../components/api";


function AdminDashboard() {
    const [userdata, setUserdata] = useState([]);

    useEffect(() => {
        const getdata = async () => {
            try {
                const response = await API.get("/api/users/getUsers");

                if (response.data.success === true) {
                    setUserdata(response.data.data);
                } else {
                    console.log(response.data.message);
                }
            } catch (error) {
                console.error(error.response?.data || error.message);
            }
        };

        getdata();
    }, []);

    return (
        <div>
            <h1>ADMIN DASHBOARD</h1>

            <h2>Total Users: {userdata.length}</h2>

            <table border="1">
                <thead>
                    <tr>
                        <th>S.No</th>
                        <th>ID</th>
                        <th>Age</th>
                        <th>Name</th>
                        <th>Email</th>
                    </tr>
                </thead>

                <tbody>
                    {userdata.map((user, index) => (
                        <tr key={user._id}>
                            <td>{index + 1}</td>
                            <td>{user._id}</td>
                            <td>{user.age}</td>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default AdminDashboard;