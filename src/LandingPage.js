
import { useState, useEffect  } from 'react';
import { createUserWithEmailAndPassword, sendPasswordResetEmail, signInWithEmailAndPassword,fetchSignInMethodsForEmail } from "firebase/auth";
import { useNavigate } from 'react-router-dom';
import { MdEmail } from "react-icons/md";
import {auth,provider} from "./config";
import {signInWithPopup} from "firebase/auth";
import { useMediaQuery } from "react-responsive";


import './App.css';

function LandingPage() {

  const isMobile= useMediaQuery({maxWidth:800});

  const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
  const navigate = useNavigate();


  const [password, setPassword] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [validate,setValidate]=useState(0);
  const [hovered, setHovered] = useState(false);
  const [right, setRight] = useState(false);
  const [inputChanged, setInputChanged] = useState(false);
  const [bydefaultValidation,setbydefaultValidation]=useState(true);
  const [singupEmail,setSignUpEmail]= useState('');
  const [singupPassword,setSignUpPassword]= useState('');
  const [singupConfirmPassword,setSignUpConfirmPassword]=useState('');
  const [signUpText, setSignUpText] = useState('');
  const [singupValidate,setSignUpValidate]=useState(false);
  const [singupInfoFlag,setSignUpInfoFlag]=useState(false);
  const [googleValue,setGoogleValue]=useState('');
  const [loginCard,setLoginCard]=useState(false);
  const [signUpCard,setSignUpCard]=useState(true);
  useEffect(() => {
    // Validate when inputChanged state changes
    handleValidation();
  }, [inputChanged]);

  //Important
 
  const handleLogin = () => {
    // Validate login values
    handleValidation();
      
    // If login validation passes, sign in the user
    if (validate === 1) {
      signInWithEmailAndPassword(auth, userEmail, password)
        .then((userCredential) => {
            const user=userCredential.user;
            localStorage.setItem('token',user.accessToken);
            localStorage.setItem('user',JSON.stringify(user)); 
          navigate('/Dashboard');
        })
        .catch((error) => {
          alert("Error during login. If you don't have account Sing Up.");
        });
    }
  };
  
  const forgetPasswordCheck = async () => {
    if (userEmail === '' || !isValidEmail(userEmail)) {
      alert("Enter a correct Email and press Forgot Button.");
    } else {
     
          sendPasswordResetEmail(auth, userEmail).then(() => {
            alert("Check your email for a password reset link.");
          }).catch((error) => {
            alert("Error sending password reset email: " + error.message);
          });
      
      
    }
  };
  
  

  const handleSignUPfirebase=async (e)=>{
    
    try{
        const userCredential=await createUserWithEmailAndPassword(auth, singupEmail, singupPassword);
        alert("success"+userCredential);
        const user=userCredential.user;
        localStorage.setItem('token',user.accessToken);
        localStorage.setItem('user',JSON.stringify(user));  
        setSignUpInfoFlag(true);
        //navigate('/Dashboard');

    }catch(error){
        if (error.code === 'auth/email-already-in-use') {
            setSignUpText('Error: Email is already in use. Please use a different email.');
          } else if (error.code === 'auth/weak-password') {
            setSignUpText('Error: Password should be at least 6 characters.');
          } else if (error.message === 'Password is missing.') {
            setSignUpText('Error: Password is required.');
          } else {
            // Handle other errors
            setSignUpText('Error: ' + error.message);
          }
    }
  };
  const signInGoogle=()=>{
    signInWithPopup(auth,provider).then((data)=>{
        setGoogleValue(data.user.email);
        localStorage.setItem("email",data.user.email);
        localStorage.setItem("token",data.user.accessToken);
        navigate('/Dashboard');
    }).catch((error)=>{
      console.error(error.code, error.message);
      
    if (error.code === 'auth/cancelled-popup-request') {
        
        alert('Sign-in process canceled by the user. Retry!');
    } else {
        
        alert('An error occurred during sign-in.');
    }
    })
};  
  
  const handleTogglePassword = () => {
    setShowPassword(!showPassword);
    
  };
  
  const handleLoginCard= () => {
      setLoginCard(true);
      setSignUpCard(true);
      console.log(loginCard)
  }
  const handleSignUpCard= () => {
    setLoginCard(false);
    setSignUpCard(false);
  }

  const isValidEmail = (email) => {
    return emailRegex.test(email);
  };
  
  const validateSignUpValues= () =>{
    if(singupEmail===''&&singupPassword===''&&singupConfirmPassword===''){
        setSignUpText('Please Fill The Form!');
        setSignUpValidate(false);
    }else if(singupEmail===''&&singupPassword===''){
      setSignUpText('Please Fill The Form! Name & Password is Empty.');
      setSignUpValidate(false);
    }else if(singupPassword===''&& singupConfirmPassword===''){
      setSignUpText('Please Fill The Form! Password is Empty.');
      setSignUpValidate(false); 
    }else if(singupEmail===''&& singupConfirmPassword===''){
      setSignUpText('Please Fill The Form! Name and Confirm Password is Empty');
      setSignUpValidate(false); 
    }else if(singupEmail===''){
      setSignUpText('Please fill Email...');
      setSignUpValidate(false);
    }else if(singupPassword===''){
      setSignUpText('Please fill Password...');
      setSignUpValidate(false);
    }
    else if(singupConfirmPassword===''){
      setSignUpText('Please fill Confirm Password...');
      setSignUpValidate(false);
    }  
    else if(singupPassword!==singupConfirmPassword){
      setSignUpText('Password and Confirm Password Dosen`t match!');
      setSignUpValidate(false);
    }else if(!isValidEmail(singupEmail)){
      setSignUpText('Email is wrong.');
      setSignUpValidate(false);
    }
    else{
      setSignUpText('');
      handleSignUPfirebase();
      setSignUpValidate(true);
      
    }

  }

  
  useEffect(()=>{
    //working good
   //setGoogleValue(localStorage.getItem('email'));
  }); 
  const handleValidation = () => {

    if (userEmail==='' || password==='' || !isValidEmail(userEmail)) {
      if(bydefaultValidation!==true)
          setValidate(2);
      setRight(!right); 
      setHovered(false); // Reset the hover state
      //alert('Please fill in both username and password.');
    } else {
      // Perform your login logic here
      setValidate(1);
      //alert(`Logging in with username: ${userName} and password: ${password}`);
      
    }
  };

  const handleMove=()=>{
    handleValidation();
    setHovered(true);
    };
  
  return (
    <>
      {!isMobile ? (
        <body>
          {/* // background-Start */}
          <section>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
          </section>
          {/* // background-End */}

          {/* Main Card */}
          <div class={"mainCard"}>
            <h3>Cogni Sense</h3>
            <div class={"container"}>
              <p class={"text"}>Hello! Software Engineer..</p>
              <p class={"description"}>
                want some help in software engineering process from AI.<br></br>{" "}
                CongiSense is here to help you with that
              </p>
            </div>
            <div class={"mainpart"}>
              <p>Join us now it's Free.</p>
              <button class={"btn"} onClick={handleLoginCard}>
                Get Started
              </button>
            </div>
          </div>

          {/* Login Start */}

          <div className={`landing-main-card ${loginCard ? "" : "hideShow-card"}`}>
            <form>
              <div class={"headingLg"}>
                {" "}
                <h3>
                  {" "}
                  LOGIN <p>to COGNISENSE</p>
                </h3>{" "}
              </div>
              <div class={"form-content"}>
                <div>
                  <label htmlFor="mail">E-MAIL</label>
                  <input
                    className={`${
                      validate === 1
                        ? "valid-input"
                        : validate === 2
                        ? "invalid-input"
                        : ""
                    }`}
                    id="mail"
                    type="email"
                    placeholder="name"
                    onChange={(e) => {
                      setUserEmail(e.target.value);
                      setInputChanged(true);
                    }}
                  />
                </div>
                <div>
                  <label htmlFor="password">password</label>
                  <input
                    className={`${
                      validate === 1
                        ? "valid-input"
                        : validate === 2
                        ? "invalid-input"
                        : ""
                    }`}
                    id="password"
                    type={showPassword ? "password" : "text"}
                    placeholder="password"
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setInputChanged(true);
                    }}
                  />
                </div>
              </div>

              <div class={"btnsBlock"}>
                <div class="flex-box">
                  <button
                    class={"forgetPasswordbtn"}
                    type="button"
                    onClick={forgetPasswordCheck}
                  >
                    Forgot Password
                  </button>

                  <button
                    class={"btnShowHide btn"}
                    type="button"
                    onClick={handleTogglePassword}
                  >
                    <i
                      className={`bi bi-eye${
                        showPassword ? "-fill" : "-slash-fill"
                      }`}
                    ></i>
                    {showPassword ? " Show" : " Hide"}
                  </button>
                </div>
                <h2>OR</h2>
                {googleValue ? (
                  alert("Google Loged in Success")
                ) : (
                  <button
                    class={"googlebtn"}
                    onClick={signInGoogle}
                    type="button"
                  >
                    <MdEmail
                      paintOrder={"#312212"}
                      fontSize={"30px"}
                      class={"iconedit"}
                    />
                    <p>Continue With GMAIL</p>
                  </button>
                )}
                <div class={"account"}>
                  <p> Don't have an Account : </p>
                  <button
                    class={"btn"}
                    type="button"
                    onClick={handleSignUpCard}
                  >
                    SIGN UP
                  </button>
                </div>
                <div>
                  <button
                    className={`btn btnlogin ${
                      validate === 2 && right
                        ? "move-right"
                        : validate === 1
                        ? "valid-btn"
                        : "move-left"
                    }`}
                    type="button"
                    onClick={() => {
                      handleValidation();
                      handleLogin();
                    }}
                    onMouseEnter={() => {
                      setbydefaultValidation(false);
                      handleMove();
                    }}
                    onMouseLeave={() => setHovered(false)}
                  >
                    Login
                  </button>
                  
                </div>
              </div>
            </form>
          </div>

          {/* Login End */}

          {/* SignUp Start */}

          <div
            class={`landing-main-card signUP-card ${signUpCard ? "hideShow-card" : ""}`}
          >
            <form>
              <div class={"headingLg"}>
                {" "}
                <h3>
                  {" "}
                  SIGN UP <p>to COGNISENSE</p>
                </h3>{" "}
              </div>
              <div>
                <div class={"form-content"}>
                  <div>
                    <label htmlFor="email">E-MAIL</label>
                    <input
                      id="email"
                      type="email"
                      placeholder="E-mail@gmail.com"
                      onChange={(e) => setSignUpEmail(e.target.value)}
                    />
                  </div>
                  <div>
                    <label htmlFor="password">PASSWORD</label>
                    <input
                      id="password"
                      type={showPassword ? "password" : "text"}
                      placeholder="password"
                      onChange={(e) => setSignUpPassword(e.target.value)}
                    />
                  </div>
                  <div>
                    <label htmlFor="confirmpassword">CONFIRM PASSWORD</label>
                    <input
                      id="password"
                      type={showPassword ? "password" : "text"}
                      placeholder="password"
                      onChange={(e) => setSignUpConfirmPassword(e.target.value)}
                    />
                  </div>
                </div>
                <div class={"btnsBlock"}>
                  <button
                    class={"btnShowHide btn"}
                    type="button"
                    onClick={handleTogglePassword}
                  >
                    <i
                      className={`bi bi-eye${
                        showPassword ? "-fill" : "-slash-fill"
                      }`}
                    ></i>
                    {showPassword ? " Show" : " Hide"}
                  </button>{" "}
                  <br />
                  <div>
                    <p class={"errorMessage"}>{signUpText}</p>
                  </div>
                  <div class={"account"}>
                    <p> Already have an Account : </p>
                    <button
                      class={"btn"}
                      type="button"
                      onClick={handleLoginCard}
                    >
                      LOG IN
                    </button>
                  </div>
                  <div>
                    <button
                      className={`btn btnSignup`}
                      type="button"
                      onClick={validateSignUpValues}
                    >
                      SIGN UP
                    </button>
                  </div>
                </div>
              </div>
            </form>
          </div>

          {/* SignUp End */}
        </body>
      ) : (
        <body class={"mbl-body"}>
          {/* Login Start */}
          <div class={"title"}>
            <h2>Cogni Sense</h2>
            <p class="text-Lucid">
              <i> welcome! please join us by pressing the button.</i>
            </p>
            <button onClick={handleLoginCard} class={"btn"}>
              Get Started
            </button>
          </div>
          <div class={`mobile-main-card ${loginCard ? "" : "hideShow-card"}`}>
            <form>
              <div class={"headingLg"}>
                {" "}
                <h3>
                  {" "}
                  LOGIN <p>to COGNISENSE</p>
                </h3>{" "}
              </div>
              <div class={"form-content"}>
                <div>
                  <label htmlFor="mail">E-MAIL</label>
                  <input
                    className={`${
                      validate === 1
                        ? "valid-input"
                        : validate === 2
                        ? "invalid-input"
                        : ""
                    }`}
                    id="mail"
                    type="email"
                    placeholder="name"
                    onChange={(e) => {
                      setUserEmail(e.target.value);
                      setInputChanged(true);
                    }}
                  />
                </div>
                <div>
                  <label htmlFor="password">password</label>
                  <input
                    className={`${
                      validate === 1
                        ? "valid-input"
                        : validate === 2
                        ? "invalid-input"
                        : ""
                    }`}
                    id="password"
                    type={showPassword ? "password" : "text"}
                    placeholder="password"
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setInputChanged(true);
                    }}
                  />
                </div>
              </div>

              <div class={"btnsBlock"}>
                <div class="flex-box">
                  <button
                    class={"forgetPasswordbtn"}
                    type="button"
                    onClick={forgetPasswordCheck}
                  >
                    Forgot Password
                  </button>

                  <button
                    class={"btnShowHide btn"}
                    type="button"
                    onClick={handleTogglePassword}
                  >
                    <i
                      className={`bi bi-eye${
                        showPassword ? "-fill" : "-slash-fill"
                      }`}
                    ></i>
                    {showPassword ? " Show" : " Hide"}
                  </button>
                </div>
                <h2>OR</h2>
                {googleValue ? (
                  alert("Google Loged in Success")
                ) : (
                  <button
                    class={"googlebtn"}
                    onClick={signInGoogle}
                    type="button"
                  >
                    <MdEmail
                      paintOrder={"#312212"}
                      fontSize={"30px"}
                      class={"iconedit"}
                    />
                    <p>Continue With GMAIL</p>
                  </button>
                )}
                <div class={"account"}>
                  <p> Don't have an Account : </p>
                  <button
                    class={"btn"}
                    type="button"
                    onClick={handleSignUpCard}
                  >
                    SIGN UP
                  </button>
                </div>
                <div>
                  <button
                    className={`btn btnlogin ${
                      validate === 2 && right
                        ? "move-right"
                        : validate === 1
                        ? "valid-btn"
                        : "move-left"
                    }`}
                    type="button"
                    onClick={() => {
                      handleValidation();
                      handleLogin();
                    }}
                    onMouseEnter={() => {
                      setbydefaultValidation(false);
                      handleMove();
                    }}
                    onMouseLeave={() => setHovered(false)}
                  >
                    Login
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* Login End */}

          {/* SignUp Start */}

          <div class={`mobile-main-card ${signUpCard ? "hideShow-card" : ""}`}>
            <form>
              <div class={"headingLg"}>
                {" "}
                <h3>
                  {" "}
                  SIGN UP <p>to COGNISENSE</p>
                </h3>{" "}
              </div>
              <div>
                <div class={"form-content"}>
                  <div>
                    <label htmlFor="email">E-MAIL</label>
                    <input
                      id="email"
                      type="email"
                      placeholder="E-mail@gmail.com"
                      onChange={(e) => setSignUpEmail(e.target.value)}
                    />
                  </div>
                  <div>
                    <label htmlFor="password">PASSWORD</label>
                    <input
                      id="password"
                      type={showPassword ? "password" : "text"}
                      placeholder="password"
                      onChange={(e) => setSignUpPassword(e.target.value)}
                    />
                  </div>
                  <div>
                    <label htmlFor="confirmpassword">CONFIRM PASSWORD</label>
                    <input
                      id="password"
                      type={showPassword ? "password" : "text"}
                      placeholder="password"
                      onChange={(e) => setSignUpConfirmPassword(e.target.value)}
                    />
                  </div>
                </div>
                <div class={"btnsBlock"}>
                  <button
                    class={"btnShowHide btn"}
                    type="button"
                    onClick={handleTogglePassword}
                  >
                    <i
                      className={`bi bi-eye${
                        showPassword ? "-fill" : "-slash-fill"
                      }`}
                    ></i>
                    {showPassword ? " Show" : " Hide"}
                  </button>{" "}
                  <br />
                  <div>
                    <p class={"errorMessage"}>{signUpText}</p>
                  </div>
                  <div class={"account"}>
                    <p> Already have an Account : </p>
                    <button
                      class={"btn"}
                      type="button"
                      onClick={handleLoginCard}
                    >
                      LOG IN
                    </button>
                  </div>
                  <div>
                    <button
                      className={`btn btnSignup`}
                      type="button"
                      onClick={validateSignUpValues}
                    >
                      SIGN UP
                    </button>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </body>
      )}
    </>
  );
}

export default LandingPage;
