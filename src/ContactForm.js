
  import "./ContactForm.css";
  import "./App.css";
  import { BsSendFill } from "react-icons/bs";
  import { useMediaQuery } from "react-responsive";
  import { MdEmail } from "react-icons/md";
  import React, { useRef } from 'react';
  import emailjs from '@emailjs/browser';

  function Contact(){
    const form = useRef();

    const sendEmail = (e) => {
      e.preventDefault();
      console.log(form)
      emailjs
      .sendForm('service_00h9uav', 'template_o33fqao', form.current, 'NJuSOflHt1BMQZ8ep')
      .then(
        (response) => {
          console.log('SUCCESS!', response);
          alert('Mail Sent Successfully!');
        },
        (error) => {
          console.log('FAILED...', error);
          alert('FAILED... Error in network');
        }
      );

    };
      const isMobile_WIDTH = useMediaQuery({maxWidth:800})
      return (
        <>
          {isMobile_WIDTH ? (
            <body class={"centerblock main-container"}>
              <div class={"about "}>
                <h3 class={"heading"}>
                  <b>Contact Us</b>
                </h3>
                <p class={"caption"}>Send A Message</p>

                <form ref={form} onSubmit={sendEmail} class={"mbl-contact-form"}>
                  <div class={"form-content"}>
                    <div>
                      <input id="name" name="user_name"  type="text" placeholder="You Name Here" />
                    </div>

                    <div>
                      <input
                        id="email"
                        name="user_email" 
                        type="email"
                        placeholder="Email@gmail.com"
                      />
                    </div>
                    <div>
                      <textarea
                        className={"mbl-message-box"}
                        rows={"10"}
                        cols={"38"}
                        name="message"
                        id="Message"
                        type={"text"}
                        placeholder="Write You Message"
                      />
                    </div>
                  </div>

                  <button class={"mbl-sendbtn"} type="button">
                    <p>S E N D</p>
                    <BsSendFill class={"iconedit"} />
                  </button>
                </form>
              </div>
            </body>
          ) : (
            <body class={"centerblock main-container"}>
              <div class={"about"}>
                <h3 class={"heading"}>
                  <b>Contact Us</b>
                </h3>
                <p class={"caption"}>Send A Message</p>
                <div class={"contact-container"}>
                  <div class={`landing-main-card contactBG contactform`}>
                    <form ref={form} onSubmit={sendEmail} class={""}>
                      <div class={"form-content"}>
                        <div>
                          <input
                            id="name"
                            type="text"
                            name="user_name"
                            placeholder="You Name Here"
                          />
                        </div>

                        <div>
                          <input
                            id="email"
                            type="email"
                            name="user_email"
                            placeholder="Email@gmail.com"
                          />
                        </div>
                        <div>
                          <textarea
                            rows={"10"}
                            cols={"50"}
                            id="Message"
                            name="message" 
                            type={"text"}
                            placeholder="Write You Message"
                          />
                        </div>
                      </div>

                      <button class={"googlebtn"} type="submit">
                        <p>S E N D</p>
                        <BsSendFill class={"iconedit"} />
                      </button>
                    </form>
                  </div>
                  <div className={"contact-info-box"}>
                    <h5> Helping Links: </h5>
                    <div className="r-f">
                      <MdEmail color="red" />
                      <a href="mailto:usman@gmail.com">usman@gmail.com</a>
                    </div>
                    <div className="r-f">
                      <MdEmail color="blue" />
                      <a href="mailto:sumbal@gmail.com">sumbal@gmail.com</a>
                    </div>
                    <div className="r-f">
                      <MdEmail  color="green" />
                      <a href="mailto:asad@gmail.com">asad@gmail.com</a>
                    </div>
                  </div>
                </div>
              </div>
            </body>
          )}
        </>
      );
  }

  export default Contact;