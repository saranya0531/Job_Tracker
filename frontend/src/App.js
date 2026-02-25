import React from "react";
import AddJob from "./components/AddJob";
import JobList from "./components/JobList";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Job Application Tracker</h2>
      <AddJob />
      <hr />
      <JobList />
    </div>
  );
}

export default App;