import React, { useState } from "react";
import { addJob } from "../services/JobService";

function AddJob() {
  const [job, setJob] = useState({
    companyName: "",
    role: "",
    status: "Applied",
    notes: "",
    appliedDate: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    addJob(job).then(() => alert("Job Added"));
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Company" onChange={e => setJob({...job, companyName:e.target.value})} />
      <input placeholder="Role" onChange={e => setJob({...job, role:e.target.value})} />
      <input type="date" onChange={e => setJob({...job, appliedDate:e.target.value})} />
      <button type="submit">Add</button>
    </form>
  );
}

export default AddJob;