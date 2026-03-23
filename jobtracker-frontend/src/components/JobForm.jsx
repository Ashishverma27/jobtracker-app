import { useState } from "react";
import { addJob } from "../api/api";

export default function JobForm({ refresh }) {
  const [job, setJob] = useState({
    companyName: "",
    jobRole: "",
    location: "",
    status: "Applied",
  });

  const handleChange = (e) => {
    setJob({ ...job, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();
    await addJob(job);
    refresh();
    setJob({
      companyName: "",
      jobRole: "",
      location: "",
      status: "Applied",
    });
  };

  return (
    <form
      onSubmit={submit}
      className="p-6 rounded bg-gray-200 dark:bg-gray-900 space-y-4"
    >
      <input name="companyName" placeholder="Company Name" value={job.companyName} onChange={handleChange}
        className="w-full p-2 rounded bg-white dark:bg-gray-800 text-black dark:text-white" />

      <input name="jobRole" placeholder="Job Role" value={job.jobRole} onChange={handleChange}
        className="w-full p-2 rounded bg-white dark:bg-gray-800 text-black dark:text-white" />

      <input name="location" placeholder="Location" value={job.location} onChange={handleChange}
        className="w-full p-2 rounded bg-white dark:bg-gray-800 text-black dark:text-white" />

      <select name="status" value={job.status} onChange={handleChange}
        className="w-full p-2 rounded bg-white dark:bg-gray-800 text-black dark:text-white">
        <option>Applied</option>
        <option>Interview</option>
        <option>Rejected</option>
      </select>

      <button className="w-full bg-blue-500 text-white py-2 rounded">
        Add Job
      </button>
    </form>
  );
}