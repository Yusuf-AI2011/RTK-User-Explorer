import React, { useContext, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers } from "../../reducer/usersReducer";

const Users = () => {
  const data = useSelector((state) => state.users);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchUsers());
  }, []);

  data.load ? <h1>Loading ...</h1> : null;
  data.error == "Something went wrong!" ? <h1>{data.error}</h1> : null;

  return (
    <div className="w-full h-[100vh] bg-gray-950 flex justify-center items-center">
      <table className="w-[320px] h-[400px] bg-gray-900 text-gray-100 border-2">
        <thead>
          <tr>
            <th>ID</th>
            <th>Username</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {data?.data.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.username}</td>
              <td>{item.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Users;
