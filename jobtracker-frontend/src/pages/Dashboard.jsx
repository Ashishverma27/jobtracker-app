import { useEffect, useState } from "react";
import { getJobs, deleteJob } from "../api/api";
import JobList from "../components/JobList";
import JobForm from "../components/JobForm";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function Dashboard() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const data = await getJobs();
      setJobs(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error(error);
      setJobs([]);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteJob(id);
      fetchJobs();
    } catch (error) {
      console.error(error);
    }
  };

  // 🔍 Filter logic
  const filteredJobs = jobs.filter((job) => {
    const matchSearch = job.companyName
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchFilter =
      filter === "All" ? true : job.status === filter;

    return matchSearch && matchFilter;
  });

  return (
    <div className="flex">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 min-h-screen bg-white dark:bg-gray-950 text-black dark:text-white transition-colors duration-300">

        <Navbar />

        <div className="p-6 space-y-6">

          {/* Dashboard Cards */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-blue-500 p-4 rounded text-white">
              Total Jobs: {jobs.length}
            </div>

            <div className="bg-green-500 p-4 rounded text-white">
              Applied: {jobs.filter(j => j.status === "Applied").length}
            </div>

            <div className="bg-red-500 p-4 rounded text-white">
              Rejected: {jobs.filter(j => j.status === "Rejected").length}
            </div>
          </div>

          {/* Form + List */}
          <div className="grid md:grid-cols-2 gap-6">

            <JobForm refresh={fetchJobs} />

            <div>

              {/* Search + Filter */}
              <div className="flex gap-4 mb-4">
                <input
                  placeholder="Search company..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="p-2 rounded bg-gray-200 dark:bg-gray-800 w-full text-black dark:text-white"
                />

                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="p-2 rounded bg-gray-200 dark:bg-gray-800 text-black dark:text-white"
                >
                  <option>All</option>
                  <option>Applied</option>
                  <option>Interview</option>
                  <option>Rejected</option>
                </select>
              </div>

              <JobList jobs={filteredJobs} onDelete={handleDelete} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}