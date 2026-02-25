import React, { useState } from "react";
import JobService from "../services/JobService";

function AddJob() {
  const [job, setJob] = useState({
    companyName: "",
    role: "",
    status: "Applied",
    notes: "",
    appliedDate: ""
  });

  const handleChange = (e) => {
    setJob({ ...job, [e.target.name]: e.target.value });
  };

 const handleSubmit = (e) => {
  e.preventDefault();

  JobService.addJob(job)
    .then(() => {
      alert("Job Added Successfully!");
      window.location.reload();
    })
    .catch(error => console.error(error));
};

  return (
    <div>
      <h3>Add Job</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="companyName"
          placeholder="Company Name"
          onChange={handleChange}
          required
        />
        <br /><br />

        <input
          type="text"
          name="role"
          placeholder="Role"
          onChange={handleChange}
          required
        />
        <br /><br />

        <select name="status" onChange={handleChange}>
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Rejected">Rejected</option>
          <option value="Offer">Offer</option>
        </select>
        <br /><br />

        <input
          type="date"
          name="appliedDate"
          onChange={handleChange}
          required
        />
        <br /><br />

        <textarea
          name="notes"
          placeholder="Notes"
          onChange={handleChange}
        />
        <br /><br />

        <button type="submit">Add Job</button>
      </form>
    </div>
  );
}

export default AddJob;