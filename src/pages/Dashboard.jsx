import { useState } from "react";
import UserForm from "../components/UserForm";
import {
  useCreateUser,
  useUpdateUser,
  useDeleteUser,
  useUsers,
} from "../hooks/react-query/use-Auth";

const Dashboard = () => {
  const [editingUser, setEditingUser] = useState(null);

  const { data: users = [] } = useUsers();
  const createMutation = useCreateUser();
  const updateMutation = useUpdateUser();
  const deleteMutation = useDeleteUser();

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Dashboard</h2>

      {/* Create Section */}
      <div className="bg-white p-6 rounded-lg shadow-sm border mb-8">
        <h3 className="text-lg font-semibold mb-4 text-gray-700">
          {editingUser ? "Edit User" : "Add New User"}
        </h3>
        <UserForm
          defaultValues={editingUser || { name: "", email: "" }}
          submitLabel={editingUser ? "Save" : "Create"}
          onSubmit={(data) => {
            if (editingUser) {
              updateMutation.mutate(
                { ...editingUser, ...data },
                { onSuccess: () => setEditingUser(null) }
              );
            } else {
              createMutation.mutate(data, {
                onSuccess: () => setEditingUser(null),
              });
            }
          }}
        />
      </div>

      {/* List Section */}
      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-3 text-sm font-medium text-gray-500">
                User
              </th>
              <th className="px-6 py-3 text-sm font-medium text-gray-500 text-right">
                Actions
              </th>
            </tr>
          </thead>
      
          <tbody className="divide-y">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <p className="font-medium text-gray-900">{user.name}</p>
                  <p className="text-sm text-gray-500">{user.email}</p>
                </td>
                <td className="px-6 py-4 text-right space-x-2">
                  <button
                    onClick={() => setEditingUser(user)}
                    className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-1.5 rounded text-sm font-medium transition-colors"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteMutation.mutate(user.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-1.5 rounded text-sm font-medium transition-colors"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
