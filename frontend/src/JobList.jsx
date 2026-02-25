import React, { useEffect, useState } from "react";
import { getJobs, deleteJob } from "../services/JobService";

function JobList() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    getJobs().then(res => setJobs(res.data));
  }, []);

  return (
    <div>
      {jobs.map(job => (
        <div key={job.id}>
          <h4>{job.companyName}</h4>
          <p>{job.role} - {job.status}</p>
          <button onClick={() => deleteJob(job.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default JobList;