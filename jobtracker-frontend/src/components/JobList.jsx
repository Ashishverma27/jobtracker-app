export default function JobList({ jobs, onDelete }) {
  const safeJobs = Array.isArray(jobs) ? jobs : [];

  return (
    <div className="space-y-4">
      {safeJobs.map((job) => (
        <div
          key={job.id}
          className="p-4 rounded bg-gray-200 dark:bg-gray-900 flex justify-between"
        >
          <div>
            <h3>{job.companyName}</h3>
            <p>{job.jobRole} - {job.location}</p>
            <p>{job.status}</p>
          </div>

          <button
            onClick={() => onDelete(job.id)}
            className="bg-red-500 text-white px-3 rounded"
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}