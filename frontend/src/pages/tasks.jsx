
import { useState, useEffect } from "react";
import API from "../components/api";

function Tasks() {

    const [tasks, setTasks] = useState([]);

    const [taskdata, setTaskdata] = useState({
        title: "",
        description: ""
    });

    const [loading, setLoading] = useState(false);

    // HANDLE INPUT CHANGES
    const handleChange = (e) => {
        setTaskdata({
            ...taskdata,
            [e.target.name]: e.target.value
        });
    };

    // GET TASKS
    const getTasks = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.get("/api/tasks/get", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setTasks(response.data.data);

        } catch (error) {
            console.log("Error fetching tasks:", error);
        }
    };

    // CREATE TASK
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const token = localStorage.getItem("token");

            const response = await API.post(
                "/api/tasks/create",
                taskdata,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert(response.data.message);

            setTaskdata({
                title: "",
                description: ""
            });

            getTasks();

        } catch (error) {
            console.log("Error creating task:", error);
            alert(error.response?.data?.message || "Failed to create task");

        } finally {
            setLoading(false);
        }
    };

    // DELETE TASK
    const handleDelete = async (id) => {
        try {
            const token = localStorage.getItem("token");

            await API.delete(`/api/tasks/delete/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            alert("Task deleted successfully");

            getTasks();

        } catch (error) {
            console.log("Error deleting task:", error);
            alert(error.response?.data?.message || "Failed to delete task");
        }
    };

    // FETCH TASKS WHEN PAGE LOADS
    useEffect(() => {
        getTasks();
    }, []);

    return (
        <div className="min-h-screen bg-gray-100 p-8">

            <h1 className="text-3xl font-bold text-center mb-8">
                Task Management
            </h1>

            {/* CREATE TASK FORM */}

            <form
                onSubmit={handleSubmit}
                className="bg-white max-w-lg mx-auto p-6 rounded-xl shadow space-y-4"
            >

                <h2 className="text-xl font-semibold">
                    Create New Task
                </h2>

                <input
                    type="text"
                    name="title"
                    placeholder="Enter task title"
                    value={taskdata.title}
                    onChange={handleChange}
                    required
                    minLength={3}
                    className="w-full border p-3 rounded"
                />

                <textarea
                    name="description"
                    placeholder="Enter task description"
                    value={taskdata.description}
                    onChange={handleChange}
                    required
                    className="w-full border p-3 rounded"
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
                >
                    {loading ? "Creating..." : "Create Task"}
                </button>

            </form>

            {/* DISPLAY TASKS IN TABLE */}

            <div className="max-w-5xl mx-auto mt-10">

                <h2 className="text-2xl font-bold mb-5">
                    My Tasks
                </h2>

                <div className="overflow-x-auto bg-white rounded-lg shadow">

                    <table className="w-full border-collapse">

                        <thead className="bg-gray-200">

                            <tr>
                                <th className="border p-3">S.No</th>
                                <th className="border p-3">Title</th>
                                <th className="border p-3">Description</th>
                                <th className="border p-3">Status</th>
                                <th className="border p-3">Action</th>
                            </tr>

                        </thead>

                        <tbody>

                            {tasks.length === 0 ? (

                                <tr>
                                    <td colSpan="5" className="text-center p-5">
                                        No tasks found
                                    </td>
                                </tr>

                            ) : (

                                tasks.map((task, index) => (

                                    <tr key={task._id} className="text-center">

                                        <td className="border p-3">
                                            {index + 1}
                                        </td>

                                        <td className="border p-3">
                                            {task.title}
                                        </td>

                                        <td className="border p-3">
                                            {task.description}
                                        </td>

                                        <td className="border p-3">
                                            {task.status}
                                        </td>

                                        <td className="border p-3">

                                            <button
                                                onClick={() => handleDelete(task._id)}
                                                className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                                            >
                                                Delete
                                            </button>

                                        </td>

                                    </tr>

                                ))

                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>
    );
}

export default Tasks;
