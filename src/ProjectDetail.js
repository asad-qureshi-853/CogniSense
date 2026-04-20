import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getDatabase, ref, get } from "firebase/database";
import './Project.css';

function ProjectDetail() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const db = getDatabase();
      const projectRef = ref(db, `ProjectDatabase/${id}`);
      const snapshot = await get(projectRef);

      if (snapshot.exists()) {
        setProject(snapshot.val());
      } else {
        console.log("No project found");
      }
      setIsLoading(false);
    };

    fetchData();
  }, [id]);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!project) {
    return <div>No project found</div>;
  }

  // Convert project object into an array of objects
  const projectData = Object.entries(project).map(([key, value]) => ({ key, value }));

  return (
    <div className="centerblock main-container">
      <h2>Project Details</h2>
      <table className="project-table" style={{background: "#f0f0f0"}}>
        <thead>
          <tr>
            <th>Field</th>
            <th>Value</th>
          </tr>
        </thead>
        <tbody>
          {projectData.map((item, index) => (
            <tr key={index}>
              <td>{item.key}</td>
              <td>{typeof item.value === 'object' ? JSON.stringify(item.value) : item.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProjectDetail;
