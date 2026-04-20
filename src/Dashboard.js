import React, { useState, useEffect } from "react";
import { auth } from "./config";
import { Link, useNavigate } from 'react-router-dom';
import "./App.css";
import { getDatabase, ref, get } from "firebase/database";

function Dashboard({ setUserId }) {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [recentWork, setRecentWork] = useState([]);

    useEffect(() => {
        // Attach an observer on the Auth object to check for user status
        const unsubscribe = auth.onAuthStateChanged(currentUser => {
            if (currentUser) {
                console.log("Logged in as:", currentUser.uid);
                setUser(currentUser);
            } else {
                console.log("Not logged in");
                setUser(null);
                navigate('/login'); // Redirect to login if not logged in
            }
        });

        return () => unsubscribe(); // Clean up the observer
    }, [navigate]);

    useEffect(() => {
        if (user) {
            console.log("Current logged in user ID: ", user.uid);
            setUserId(user.uid)
            fetchData();
        }
    }, [user]); // This useEffect runs when `user` state changes

    const fetchData = async () => {
        try {
            const db = getDatabase();
            const projectRef = ref(db, 'ProjectDatabase');
            const snapshot = await get(projectRef);
    
            if (snapshot.exists()) {
                const projects = [];
                snapshot.forEach(childSnapshot => {
                    const id = childSnapshot.key;  // Capture the Firebase unique key
                    const project = { id, ...childSnapshot.val() };
                    if (project.userId === user.uid) {
                        projects.push(project);
                    }
                });
                projects.sort((a, b) => b.projectDate.localeCompare(a.projectDate));
                const recentProjects = projects.slice(0, 3);
                setRecentWork(recentProjects);
            } else {
                console.log("No projects found");
            }
        } catch (error) {
            console.error("Error fetching recent work data:", error);
        }
    };
    

    const logout = () => {
        auth.signOut().then(() => {
            localStorage.clear();
            navigate('/');
        }).catch((error) => {
            console.error('Error signing out:', error);
        });
    };

    return (
        <body>
            <div className='centerblock main-container '>
                <button onClick={logout} className={'btnLogout btn'}>LOG OUT </button>
                <h6>welcome to</h6>
                <h2 className={'heading text-Lucid'}><b>Dashboard</b></h2>
                <h6 className={'text-description'}>
                    Want to Start a New Project? <Link to="/CreateScreen" className="btn btn-dark bg-gradient ms-4 sm-btn">Create Project</Link>
                </h6>

                <div className="container-card">
                    <h3 className="text-light text-Segoe">Recent Work</h3>
                    <div className="inner-box">
                        {recentWork.map((project, index) => (
                            <div className="col-md-4 card-1" key={index}>
                                <div className="card-body">
                                    <div className="date d-flex justify-content-end">{project.projectDate}</div>
                                    <h3 className="card-title"><b>{project.title}</b></h3>
                                    <h5 className="card-text mt-2">{project.projectDescription}</h5>
                                    <Link to={`/projectdetail/${project.id}`} className="btn card-btn">See Again</Link>
                                </div>
                            </div>
                        ))}
                        </div>
                </div>

                <div className="info mt-4 m-auto">
                    <div className="row m-auto p-1">
                        <p>
                            <b>
                                Using AI and Human experience, we want to make SDLC more accurate
                                to reduce ambiguity between users and customers in a software company that builds software.
                                It will give accurate results using AI.
                            </b>
                        </p>
                    </div>
                </div>
            </div>
        </body>
    );
}

export default Dashboard;
