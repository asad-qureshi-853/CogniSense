import React, { useState, useEffect } from "react";
import { getDatabase, ref, get } from "firebase/database";
import { auth } from "./config"; // Assuming config is where your Firebase config and auth are exported
import "./Project.css";
import { Link } from "react-router-dom";

function Project() {
  const [projectData, setProjectData] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Attach an observer on the Auth object to check for user status
    const unsubscribe = auth.onAuthStateChanged(currentUser => {
      if (currentUser) {
        console.log("Logged in as:", currentUser.uid);
        setUser(currentUser);
        fetchData(currentUser.uid); // Fetch data after setting user
      } else {
        console.log("Not logged in");
        setUser(null);
      }
    });

    return () => unsubscribe(); // Clean up the observer
  }, []);

  const fetchData = async (userId) => {
    try {
      const db = getDatabase();
      const projectRef = ref(db, 'ProjectDatabase');
      const snapshot = await get(projectRef);
  
      if (snapshot.exists()) {
        const userProjects = [];
        snapshot.forEach(childSnapshot => {
          const id = childSnapshot.key; // Capture the Firebase unique key
          const project = { id, ...childSnapshot.val() }; // Spread the rest of the project data
          if (project.userId === userId) {
            userProjects.push(project);
          }
        });
        userProjects.sort((a, b) => b.projectDate.localeCompare(a.projectDate));
        setProjectData(userProjects);
      } else {
        console.log("No projects found");
      }
    } catch (error) {
      console.error("Error fetching project data:", error);
    }
  };

  return (
    <body className={"centerblock main-container"}>
      <div className={"maindiv"}>
        <h3 className={"heading"}>
          <b>Project</b>
        </h3>
        <p className={"caption"}>Show Your Project History</p>
        <div className={"project-flex-box"}>
          {projectData.map((project, index) => (
            <div className={"history-container"} key={index}>
              <p className={"date"}>Dated: {project.projectDate}</p>
              <div className={"flex-row"}>
                <h5>Summary</h5>
                <p>
                  <i>{project.projectDescription}</i>
                </p>
              </div>
              <Link to={`/projectdetail/${project.id}`} className="btn">Show</Link> 
            </div>
          ))}
        </div>
      </div>
    </body>
  );
}

export default Project;
