import React, { useEffect, useState } from "react";
import JobService from "../services/JobService";

function Dashboard() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    JobService.getAllJobs()
      .then(res => setJobs(res.data))
      .catch(error => console.error(error));
  }, []);

  const total = jobs.length;
  const applied = jobs.filter(job => job.status === "Applied").length;
  const interview = jobs.filter(job => job.status === "Interview").length;
  const rejected = jobs.filter(job => job.status === "Rejected").length;
  const offer = jobs.filter(job => job.status === "Offer").length;

  return (
    <div style={{ display: "flex", gap: "20px", marginBottom: "20px" }}>
      <div style={cardStyle}>Total: {total}</div>
      <div style={cardStyle}>Applied: {applied}</div>
      <div style={cardStyle}>Interview: {interview}</div>
      <div style={cardStyle}>Rejected: {rejected}</div>
      <div style={cardStyle}>Offer: {offer}</div>
    </div>
  );
}

const cardStyle = {
  border: "1px solid black",
  padding: "10px",
  width: "120px",
  textAlign: "center"
};

export default Dashboard;