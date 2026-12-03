import React, {
  useEffect,
  useState,
} from "react";

import axios from "axios";

const AdminUsers = () => {
  const [users, setUsers] =
    useState([]);

  useEffect(() => {
    const fetchUsers =
      async () => {
        try {
          const token =
            localStorage.getItem(
              "token"
            );

          const response =
            await axios.get(
              "http://localhost:5000/api/admin/users",
              {
                headers: {
                  Authorization: `Bearer ${token}`,
                },
              }
            );

          if (
            response.data.success
          ) {
            setUsers(
              response.data.users
            );
          }
        } catch (error) {
          console.log(error);
        }
      };

    fetchUsers();
  }, []);

  return (
    <div>

      <h1 className="text-3xl font-bold">
        Users
      </h1>

      <p className="text-gray-500 mt-2 mb-8">
        Manage registered users.
      </p>

      <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead className="bg-gray-50">

              <tr>

                <th className="text-left p-4">
                  Name
                </th>

                <th className="text-left p-4">
                  Email
                </th>

                <th className="text-left p-4">
                  Phone
                </th>

                <th className="text-left p-4">
                  Role
                </th>

                <th className="text-left p-4">
                  Joined
                </th>

              </tr>

            </thead>

            <tbody>

              {users.map(
                (user) => (
                  <tr
                    key={
                      user._id
                    }
                    className="border-t"
                  >

                    <td className="p-4 font-semibold">
                      {user.name}
                    </td>

                    <td className="p-4 text-gray-600">
                      {user.email}
                    </td>

                    <td className="p-4 text-gray-600">
                      {user.phone}
                    </td>

                    <td className="p-4">

                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold ${
                          user.role ===
                          "admin"
                            ? "bg-red-100 text-red-600"
                            : "bg-blue-100 text-blue-600"
                        }`}
                      >
                        {
                          user.role
                        }
                      </span>

                    </td>

                    <td className="p-4 text-gray-500">
                      {new Date(
                        user.createdAt
                      ).toLocaleDateString(
                        "en-IN"
                      )}
                    </td>

                  </tr>
                )
              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};

export default AdminUsers;