import React from 'react'

import ENDPOINTS from '../../services/Endpoints'
import newInstance from '../../services/newInstance'
import { userRoles } from '../../utils/Constants'
import { toast } from 'react-hot-toast';
import ButtonSpinner from '../../components/Spinner/ButtonSpinner';

interface User {
    email: string;
    role: string;
    status: string;
}

const CreateUser: React.FC = () => {
  const [loading, setLoading] = React.useState<boolean>(false);
  const [user, setUser] = React.useState<User>({
    email: '',
    role: 'user',
    status: 'active',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user.email || !user.role) {
      toast.error("Please fill in all required fields.", {
        position: "top-center",
      });
      return;
    }

    setLoading(true);
    try {
        const response = await fetch('http://localhost:5000/users', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(user),
        });
        if (response.status === 201) {
            const successMessage = (await response.json()).message;
            toast.success(successMessage, {
              position: "top-center",
              duration: 5000,
          });
          setUser({
            email: '',
            role: 'user',
            status: 'active',
          });
        } else {
            const errorData = await response.json();
            const errorMessage = errorData?.error || 'An error occurred during user creation';
            toast.error(errorMessage, {
              position: "top-center",
              duration: 5000,
          });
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
    <div className="min-h-screen py-16 px-4 md:px-16">
      <div className="mb- text-sm text-gray-500">
        Dashboard <span className="text-green-700">Users</span>
      </div>
      <h1 className="mb-24 text-3xl font-bold">Create User</h1>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <form className="" onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Email*</label>
              <input type="email" value={user.email} onChange={(e) => setUser({...user, email: e.target.value})} className="w-full p-2 border border-gray-300 rounded" placeholder="Enter email" />
            </div>
            <div className="mb-4 flex items-center justify-center gap-4">
              <div className="w-full">
                <label className="block text-gray-700 mb-2">Role*</label>
                <select name="role" value={user.role} className="w-full p-2 border border-gray-300 rounded"
                  onChange={(e) => setUser({...user, role: e.target.value})}>
                    {userRoles.map((role) => (
                      <option key={role.id} value={role.id}>{role.roleTitle}</option>
                    ))}
                </select>
              </div>
              <div className="w-full">
                <label className="block text-gray-700 mb-2">Status*</label>
                <select name="status" value={user.status} onChange={(e) => setUser({...user, status: e.target.value})} className="w-full p-2 border border-gray-300 rounded">
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
            </div>
            <div className="flex justify-end">
              <button disabled={loading} type="submit" className="flex items-center gap-2 bg-green-700 text-white px-4 py-2 rounded-lg hover:bg-green-800">
                {loading && <ButtonSpinner />}
                <span className="">Create User</span>
              </button>
            </div>
          </form>
        </div>
    </div>
  )
}

export default CreateUser