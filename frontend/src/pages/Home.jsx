import React, {useEffect, useState} from "react";
import {fetchJobs} from "../api/jobs";

export default function Home(){
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(()=>{
    fetchJobs().then((res)=>{ setJobs(res); setLoading(false); })
  }, []);
  return (
    <div>
      {loading && <div className="card">Loading jobs…</div>}
      <div style={{display:"grid", gap:12}}>
        {!loading && jobs.length===0 && <div className="card">No jobs available</div>}
        {jobs.map(j => (
          <div key={j.id} className="card">
            <div className="job-title">{j.title}</div>
            <div className="job-meta">{j.company} • {j.location}</div>
            <div style={{marginTop:8}}>
              <a className="apply-link" href={j.url} target="_blank" rel="noreferrer">Apply</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
