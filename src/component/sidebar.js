import React, { useState } from "react";
import '../sidebar.css';
import { Link, Route } from "react-router-dom";
import dashboardimg from "../img/icons/gradientDashboard.png";
import aboutusimg from "../img/icons/info.png";
import createimg from "../img/icons/create.png";
import projectimg from "../img/icons/project-gradient.png";
import contactusimg from "../img/icons/contactus.png";
import faqsimg from "../img/icons/question.png";
import trainingimg from "../img/icons/training.png";  // Add training icon
import testingimg from "../img/icons/testing.png";    // Add testing icon
import { LuMenu } from "react-icons/lu";
import { MdClose } from "react-icons/md";
import { useMediaQuery } from "react-responsive";

function Sidebar() {
    const isMOBILE_WIDTH = useMediaQuery({ maxWidth: 800 });
    const [activeItem, setActiveItem] = useState("Dashboard");
    const [isActiveScreen, setIsActiveScreen] = useState(false);
    const [isHelpOpen, setIsHelpOpen] = useState(false);

    const handleMenuScreen = () => {
        setIsActiveScreen(!isActiveScreen);
    };
    const handleItemClick = (itemName) => {
        setActiveItem(itemName);
        if (itemName === "help") {
            setIsHelpOpen(true);
        } else {
            setIsHelpOpen(false);
        }
    };

    return (
        <>
            {isMOBILE_WIDTH ? (
                <>
                    <button className="menu-btn" onClick={handleMenuScreen}>
                        {isActiveScreen ? (
                            <MdClose
                                style={{ background: "transparent" }} // Set the background to transparent
                                color="white"
                            />
                        ) : (
                            <LuMenu
                                style={{ background: "transparent" }} // Set the background to transparent
                                color="white"
                            />
                        )}
                    </button>
                    <div className={`mobile-screen-menu  ${isActiveScreen ? "active-screen" : ""}`}>
                        <Link
                            to={"/dashboard"}
                            className={"mbl-nav-item"}
                            onClick={() => handleItemClick("Dashboard")}
                        >
                            <img className={"nav-item-icon custome"} src={dashboardimg} />
                            <div className={"mbl-nav-item-link"}>Dashboard</div>
                        </Link>
                        <Link
                            to={"/project"}
                            className={"mbl-nav-item"}
                            onClick={() => handleItemClick("Project")}
                        >
                            <img className={"nav-item-icon"} src={projectimg} />
                            <div className={"mbl-nav-item-link"}>Project</div>
                        </Link>
                        <Link
                            to={"/createScreen"}
                            className={"mbl-nav-item"}
                            onClick={() => handleItemClick("Create")}
                        >
                            <img className={"nav-item-icon"} src={createimg} />
                            <div className={"mbl-nav-item-link"}>Create</div>
                        </Link>
                        <Link
                            to={"/Faqs"}
                            className={"mbl-nav-item"}
                            onClick={() => handleItemClick("Faqs")}
                        >
                            <img className={"nav-item-icon"} src={faqsimg} />
                            <div className={"mbl-nav-item-link"}>Faqs</div>
                        </Link>
                        <Link
                            to={"/about"}
                            className={"mbl-nav-item"}
                            onClick={() => handleItemClick("AboutUs")}
                        >
                            <img className={"nav-item-icon custome"} src={aboutusimg} />
                            <div className={"mbl-nav-item-link"}>About Us</div>
                        </Link>
                        <Link
                            to={"/contact"}
                            className={"mbl-nav-item"}
                            onClick={() => handleItemClick("Contact")}
                        >
                            <img className={"nav-item-icon"} src={contactusimg} />
                            <div className={"mbl-nav-item-link"}>Contact</div>
                        </Link>
                        <Link
                            to={"/training"}
                            className={"mbl-nav-item"}
                            onClick={() => handleItemClick("Training")}
                        >
                            <img className={"nav-item-icon"} src={trainingimg} />
                            <div className={"mbl-nav-item-link"}>Training</div>
                        </Link>
                       
                    </div>
                </>
            ) : (
                <div className={"sideNavBar"}>
                    <div className={"sidebarBlock"}>
                        <Link
                            to={"/dashboard"}
                            className={`nav-item ${activeItem === "Dashboard" ? "active-item" : ""}`}
                            onClick={() => handleItemClick("Dashboard")}
                        >
                            <img className={"nav-item-icon custome"} src={dashboardimg} />
                            <div className={"nav-item-link"}>Dashboard</div>
                        </Link>
                        <Link
                            to={"/project"}
                            className={`nav-item ${activeItem === "Project" ? "active-item" : ""}`}
                            onClick={() => handleItemClick("Project")}
                        >
                            <img className={"nav-item-icon"} src={projectimg} />
                            <div className={"nav-item-link"}>Project</div>
                        </Link>
                        <Link
                            to={"/createScreen"}
                            className={`nav-item ${activeItem === "Create" ? "active-item" : ""}`}
                            onClick={() => handleItemClick("Create")}
                        >
                            <img className={"nav-item-icon"} src={createimg} />
                            <div className={"nav-item-link"}>Create</div>
                        </Link>
                        <Link
                            to={"/training"}
                            className={`nav-item ${activeItem === "Training" ? "active-item" : ""}`}
                            onClick={() => handleItemClick("Training")}
                        >
                            <img className={"nav-item-icon"} src={trainingimg} />
                            <div className={"nav-item-link"}>Training</div>
                        </Link>

                        <div
                            onClick={() => handleItemClick("help")}
                            className={`nav-item ${activeItem === "help" ? "active-item" : ""}`}
                        >
                            <img className={"nav-item-icon"} src={faqsimg} />
                            <div className={"nav-item-link"}>Help</div>

                            {/* Popup Box */}
                            {isHelpOpen && (
                                <div className="popup-box">
                                    <Link
                                        to={"/Faqs"}
                                        className={"nav-item"}
                                        onClick={() => handleItemClick("Faqs")}
                                    >
                                        <div className={"nav-item-link"}>Faqs</div>
                                    </Link>
                                    <Link
                                        to={"/about"}
                                        className={"nav-item"}
                                        onClick={() => handleItemClick("AboutUs")}
                                    >
                                        <div className={"nav-item-link"}>About Us</div>
                                    </Link>
                                    <Link
                                        to={"/contact"}
                                        className={"nav-item"}
                                        onClick={() => handleItemClick("Contact")}
                                    >
                                        <div className={"nav-item-link"}>Contact</div>
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

export default Sidebar;
