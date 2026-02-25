import React, { useEffect, useState } from "react";
import axios from "axios";

function JobList() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = () => {
    axios.get("http://localhost:8080/api/jobs")
      .then(res => setJobs(res.data))
      .catch(error => console.error(error));
  };

  const handleDelete = (id) => {
    axios.delete(`http://localhost:8080/api/jobs/${id}`)
      .then(() => {
        fetchJobs();
      })
      .catch(error => console.error(error));
  };

  return (
    <div>
      <h3>Job List</h3>

      {jobs.length === 0 ? (
        <p>No jobs added yet.</p>
      ) : (
        jobs.map(job => (
          <div key={job.id} style={{border: "1px solid black", padding: "10px", margin: "10px 0"}}>
            <h4>{job.companyName}</h4>
            <p><b>Role:</b> {job.role}</p>
            <p><b>Status:</b> {job.status}</p>
            <p><b>Date:</b> {job.appliedDate}</p>
            <p><b>Notes:</b> {job.notes}</p>
            <button onClick={() => handleDelete(job.id)}>Delete</button>
          </div>
        ))
      )}
    </div>
  );
}

export default JobList;