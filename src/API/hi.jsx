import { useState } from "react";

const Fetch = () => {
  const baseurl = "https://dummyjson.com/users";
  const [data, setData] = useState([]);
  const getUsers = () => {
    fetch(baseurl)
      .then((res) => res.json())
      .then((json) => {
        console.log("Users:", json.users);
        setData(json.users); // store all users
      })
      .catch((err) => console.error(err));
  };

  const addUser = () => {
    fetch("https://dummyjson.com/users/add", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        firstName: "veera"
      }),
    })
      .then((res) => res.json())
      .then((newUser) => {
        console.log("Added:", newUser);
        setData((prev) => [...prev, newUser]);
      })
      .catch((err) => console.error(err));
  };

  return (
    <center>
      <h1>Welcome to Api Interaction!!!</h1>
      <button onClick={getUsers}>Get Users</button>
      <button onClick={addUser}>Add User</button>

      <table>
        <thead>
          <tr>
            <th>First Name</th>
  
          </tr>
        </thead>
        <tbody>
          {data.map((user) => (
            <tr>
              <center>
              <td>{user?.firstName}</td>

             </center>
            </tr>
          ))}
        </tbody>
      </table>
    </center>
  );
};

export default Fetch;
