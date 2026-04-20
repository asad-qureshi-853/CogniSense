import React from "react";
import "./App.css";

function About(){
    return (
      <body class={"centerblock main-container"} style={{width:'100vw'}}>
        <div class={"about"}>
          <h3 class={"heading"}>
            <b>About Us</b>
          </h3>
          <p class={"caption"}>what is cogniSense ?</p>
          <div class={"about-content-container"}>
            <div class="main-content-block first-content-block">
              <p class="content">
                Welcome to our innovative platform dedicated to advancing the
                field of requirements engineering! We understand the critical
                role that requirements play in the success of software projects,
                and we're here to empower requirements engineers with
                cutting-edge AI-driven solutions.
              </p>
              <br />
              <p>
                <i>
                  {" "}
                  If you got any problem go to contact and send us a message.
                </i>
              </p>
            </div>
            <div class="main-content-block main-content-block-change">
              <h2>Our Mission</h2>
              <p class="content">
                Welcome to our innovative platform dedicated to advancing the
                field of requirements engineering! We understand the critical
                role that requirements play in the success of software projects,
                and we're here to empower requirements engineers with
                cutting-edge AI-driven solutions.
              </p>
            </div>
            <div class="main-content-block ">
              <h2>Why us : AI-Powered Elicitation Techniques</h2>
              <p class="content">
                Harness the power of artificial intelligence to streamline the
                requirements elicitation process. Our platform employs
                state-of-the-art algorithms to assist requirements engineers in
                identifying, analyzing, and prioritizing project requirements
                more efficiently.
              </p>
            </div>
            <div class="main-content-block main-content-block-change">
              <h2>Why us : Expert-Driven Guidance</h2>
              <p class="content">
                Access a wealth of knowledge and expertise in requirements
                engineering. Our platform not only offers AI-driven techniques
                but also provides guidance from experienced professionals in the
                field, ensuring that requirements engineers have the support
                they need at every step of the process.
              </p>
            </div>
          </div>
        </div>
      </body>
    );
}
export default About;