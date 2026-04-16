import { useEffect, useState } from "react";
import axios from "axios";
import { BASE_URL } from "../../helpers";
import type { User } from "../../types";

const Users = () => {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    getUsers();
  }, []);

  const getUsers = async () => {
    try {
      const { data } = await axios.get(`${BASE_URL}/users`);
      setUsers(data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="px-3 py-2 w-[1170px]">
      <h2 className="mb-3 dark:text-white!">Users</h2>

      <div className="rounded p-3 bg-white">
        <table className="table table-hover align-middle">
          <thead className="table-dark">
            <tr>
              <th>N</th>
              <th>Full Name</th>
              <th>Age</th>
              <th>Email</th>
              <th>Password</th>
              <th>Role</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user, index) => (
              <tr key={user.id}>
                <td>{index + 1}</td>

                <td className="fw-semibold">{user.fullName}</td>

                <td>{user.age}</td>

                <td>{user.email}</td>

                {/* password yashirilgan */}
                <td>{"*".repeat(user.password.length)}</td>

                <td>
                  <span
                    className={`btn rounded-3xl! ${
                      user.role === "admin"
                        ? "btn-outline-danger"
                        : "btn-outline-secondary"
                    }`}
                  >
                    {user.role}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {users.length === 0 && (
          <p className="text-center text-muted mt-3">
            Hech qanday user topilmadi
          </p>
        )}
      </div>
    </div>
  );
};

export default Users;