import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../store";
import { deleteUser, editUser } from "../userSlice";
import AdminLayout from "../AdminLayout/AdminLayout";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Adminuserdata: React.FC = () => {
  const users = useSelector((state: RootState) => state.users.users);
  const dispatch = useDispatch();

  const handleDelete = (index: number) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${users[index].name}?`
    );
    if (confirmDelete) {
      dispatch(deleteUser(index));
      toast.success("User deleted successfully!", {
        position: "top-right",
        autoClose: 3000,
      });
    }
  };

  const handleEdit = (index: number) => {
    const confirmEdit = window.confirm(
      `Are you sure you want to edit ${users[index].name}?`
    );
    if (confirmEdit) {
      const newName = prompt("Enter new name:", users[index].name);
      if (newName) {
        dispatch(editUser({ index, updates: { name: newName } }));
        toast.success("User updated successfully!", {
          position: "top-right",
          autoClose: 3000,
        });
      }
    }
  };

  return (
    <AdminLayout>
      <ToastContainer />
      <div className="p-4 md:p-8">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center md:text-left">
          All Registered Users
        </h2>

        {users.length === 0 ? (
          <p className="text-center text-gray-500">No users registered yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-300 md:table-auto text-sm md:text-base">
              <thead className="bg-gray-200">
                <tr>
                  <th className="border px-2 md:px-4 py-2 font-semibold text-left">
                    #
                  </th>
                  <th className="border px-2 md:px-4 py-2 font-semibold text-left">
                    Name
                  </th>
                  <th className="border px-2 md:px-4 py-2 font-semibold text-left">
                    Email
                  </th>
                  <th className="border px-2 md:px-4 py-2 font-semibold text-left">
                    Phone
                  </th>
                  <th className="border px-2 md:px-4 py-2 font-semibold text-left">
                    Password
                  </th>
                  <th className="border px-2 md:px-4 py-2 font-semibold text-left">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {users.map((user, index) => (
                  <tr
                    key={index}
                    className="hover:bg-gray-100 text-gray-700 font-normal"
                  >
                    <td className="border px-2 md:px-4 py-2">{index + 1}</td>
                    <td className="border px-2 md:px-4 py-2">{user.name}</td>
                    <td className="border px-2 md:px-4 py-2">{user.email}</td>
                    <td className="border px-2 md:px-4 py-2">{user.phone}</td>
                    <td className="border px-2 md:px-4 py-2">
                      {user.password}
                    </td>
                    <td className="border px-2 md:px-4 py-2">
                      <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                        <button
                          onClick={() => handleEdit(index)}
                          className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 font-normal text-sm"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(index)}
                          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 font-normal text-sm"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Mobile card view */}
            <div className="md:hidden mt-4 flex flex-col gap-4">
              {users.map((user, index) => (
                <div
                  key={`mobile-${index}`}
                  className="border rounded-lg p-4 shadow-sm flex flex-col gap-2"
                >
                  <div className="flex justify-between">
                    <span className="font-semibold">#{index + 1}</span>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(index)}
                        className="bg-blue-500 text-white px-2 py-1 rounded text-xs font-normal"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(index)}
                        className="bg-red-500 text-white px-2 py-1 rounded text-xs font-normal"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                  <p>
                    <span className="font-semibold">Name:</span> {user.name}
                  </p>
                  <p>
                    <span className="font-semibold">Email:</span> {user.email}
                  </p>
                  <p>
                    <span className="font-semibold">Phone:</span> {user.phone}
                  </p>
                  <p>
                    <span className="font-semibold">Password:</span>{" "}
                    {user.password}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default Adminuserdata;
