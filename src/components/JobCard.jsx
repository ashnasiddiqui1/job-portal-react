function JobCard({ job, saveJob, removeJob, isSaved }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        padding: "15px",
        marginTop: "15px",
        borderRadius: "8px",
        width: "500px"
      }}
    >
      <h3>{job.title}</h3>

      <p>{job.body}</p>

      {isSaved ? (
        <button onClick={() => removeJob(job.id)}>
          Remove Job
        </button>
      ) : (
        <button onClick={() => saveJob(job)}>
          Save Job
        </button>
      )}
    </div>
  );
}

export default JobCard;