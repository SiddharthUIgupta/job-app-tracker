import { useState, useEffect } from "react";
import Jobs from "../components/Jobs";

const JobList = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [info, setInfo] = useState(null);
  const alrest = ["a", "a", "a", "a", "a", "a", "a"];
  useEffect(() => {
    const newJobs = async () => {
      const res = await fetch("http://localhost:8000/jobs");
      const data = await res.json();
      console.log("data", data);
      const jobTitle = data.map((job) => job.title);
      setJobs(jobTitle);
    };

    const newObj = async () => {
      const resp = await fetch("https://jsonplaceholder.typicode.com/todos/1");
      const datat = await resp.json();
      console.log("info", datat);
      setInfo(datat);
    };
    newObj();

    newJobs();
  }, []);
  return (
    <>
      <section className="bg-blue-50 px-4 py-10">
        <div className="container-xl lg:container m-auto">
          <h2 className="text-3xl font-bold text-indigo-500 mb-6 text-center">
            Browse Jobs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* {jobs.map((job) => (
              <Jobs key={job.id} job={job} />
            ))} */}

            <ul>
              {jobs.map((i, index) => (
                <li key={index}> {i} </li>
              ))}
            </ul>

            <ul>
              {info ? (
                <li>
                  Title: {info.title}, Completed:{" "}
                  {info.completed ? "Yes" : "No"}
                </li>
              ) : (
                <p>test</p>
              )}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
};

export default JobList;
