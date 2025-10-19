import React from "react";
import toast from "react-hot-toast";

import { userRoles } from "../../utils/Constants";
import ENDPOINTS from "../../services/Endpoints";
import newInstance from "../../services/newInstance";
import ButtonSpinner from "../../components/Spinner/ButtonSpinner";

interface User {
    id?: string;
    email: string;
    role: string;
    status?: string;
}

interface UserModelProps {
    handleClose: () => void;
    selectedUser: User;
}

const UserModel:React.FC<UserModelProps> = (props) => {
    const { selectedUser, handleClose } = props;
    const [loading, setLoading] = React.useState<boolean>(false);
    const [user, setUser] = React.useState<User>({
        email: selectedUser?.email || '',
        role: selectedUser?.role || 'user',
    });

    const updateUser = async (e: React.FormEvent<HTMLButtonElement>) => {
        e.preventDefault();

        if (!user.email || !user.role) {
            toast.error("Please fill in all required fields.", {
              position: "top-center",
            });
            return;
        }

        if (user.email && !/\S+@\S+\.\S+/.test(user.email)) {
            toast.error("Please enter a valid email address.", {
              position: "top-center",
            });
            return;
        }

        setLoading(true);
        try {
            const response = await fetch(`http://localhost:5000/users/${selectedUser?.id}`, {
                method: 'PUT',
                headers: {
                'Content-Type': 'application/json',
                },
                body: JSON.stringify({ ...selectedUser, role: user.role, email: user.email }),
              });
            if (response.status === 200) {
                const successMessage = 'User status updated successfully';
                toast.success(successMessage, {
                  position: "top-center",
                  duration: 3000,
                  className: "success",
                });
                handleClose();
            }
        } catch (error:any) {
            const errorMessage = error.response?.data?.message || error.message || "An error occurred during fetching";
            toast.error(errorMessage, {
              position: "top-center",
              duration: 3000,
              className: "danger",
            });
        } finally {
            setLoading(false);
        }
    }

    return (
      <div className="fixed inset-0 bg-transparent bg-opacity-50 flex justify-center items-center z-50 p-4 overflow-y-auto">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl min-h-[50vh] max-h-[95vh] overflow-hidden flex flex-col">
            <div className="bg-gradient-to-r bg-green-800 text-white p-6 flex justify-between items-center">
            <div>
                <h2 className="text-3xl font-bold">Edit User</h2>
                <p className="text-sm opacity-80">
                    Fill in the form below to edit a user.
                </p>
            </div>
            </div>
            <form className='p-6 flex-1 overflow-y-auto'>
                <div className="mb-4">
                    <label className="block text-gray-700 mb-2">Email*</label>
                    <input type="email" name="email" value={user?.email} className="w-full p-2 border border-gray-300 rounded" placeholder="Enter email"
                    onChange={(e) => setUser({...user, [e.target.name]:e.target.value})} />
                </div>

                <div className="mb-4">
                    <label className="block text-gray-700 mb-2">Role*</label>
                    <select name="role" value={String(user.role)} className="w-full p-2 border border-gray-300 rounded"
                    onChange={(e) => setUser({...user, role: e.target.value})}>
                        {userRoles.map((role) => (
                            <option key={role.id} value={String(role.id)}>{role.roleTitle}</option>
                        ))}
                    </select>
                </div>

                <div className="flex justify-end gap-2">
                    <button className="px-4 py-2 text-gray-700 border rounded hover:bg-gray-100 cursor-pointer" onClick={() => handleClose()} >
                    Cancel
                    </button>
                    <button disabled={loading} type="submit" className="flex items-center gap-2 px-4 py-2 bg-green-700 text-white rounded hover:bg-green-800" onClick={updateUser}>
                        {loading && <ButtonSpinner />}
                        Edit User
                    </button>
                </div>
            </form>
        </div>
    </div>
    );
}

export default UserModel;