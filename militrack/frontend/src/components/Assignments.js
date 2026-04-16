import React, { useEffect, useState } from "react";
import API from "../api";

function Assignments() {
  const [data, setData] = useState([]);

  useEffect(() => {
    API.get("/assignments")
      .then(res => {
        console.log(res.data);
        setData(res.data);
      })
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>Assignments</h2>
      {data.map(item => (
        <div key={item.id}>
          <p>{item.asset} - {item.quantity}</p>
        </div>
      ))}
    </div>
  );
}

export default Assignments;