import React, { useEffect, useState } from "react";
import API from "../api";

function Transfers() {
  const [msg, setMsg] = useState("");

  useEffect(() => {
    API.get("/transfers")
      .then((res) => setMsg(res.data.message))
      .catch(() => setMsg("Error loading transfers"));
  }, []);

  return (
    <div>
      <h2>Transfers</h2>
      <p>{msg}</p>
    </div>
  );
}

export default Transfers;