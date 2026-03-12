import { useEffect, useState } from "react";
import JobCard from "./components/JobCard";

function App() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [savedJobs, setSavedJobs] = useState([]);
  const [viewMode, setViewMode] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json())
      .then((data) => {
        setJobs(data.slice(0, 20));
        setLoading(false);
      });
  }, []);

  const saveJob = (job) => {
    if (!savedJobs.find((j) => j.id === job.id)) {
      setSavedJobs([...savedJobs, job]);
    }
  };

  const removeJob = (jobId) => {
    setSavedJobs(savedJobs.filter((job) => job.id !== jobId));
  };

  const filteredJobs = jobs.filter((job) =>
    job.title.toLowerCase().includes(search.toLowerCase())
  );

  const displayedJobs = viewMode === "saved" ? savedJobs : filteredJobs;

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>💼 Job Listing Portal</h1>

      <input
        type="text"
        placeholder="Search jobs..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: "10px", width: "300px", marginRight: "10px" }}
      />

      <button onClick={() => setViewMode("all")} style={{ marginRight: "10px" }}>
        All Jobs
      </button>

      <button onClick={() => setViewMode("saved")}>
        Saved Jobs
      </button>

      <h3>Saved Jobs Count: {savedJobs.length}</h3>

      {loading ? (
        <p>Loading jobs...</p>
      ) : displayedJobs.length === 0 ? (
        <p>No jobs found.</p>
      ) : (
        displayedJobs.map((job) => (
          <JobCard
            key={job.id}
            job={job}
            saveJob={saveJob}
            removeJob={removeJob}
            isSaved={savedJobs.some((j) => j.id === job.id)}
          />
        ))
      )}
    </div>
  );
}

export default App;