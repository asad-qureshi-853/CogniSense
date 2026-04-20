import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProjectDataSetForm from './ProjectDataSetForm';
import RequirementEngineerForm from './RequirementEngineerForm';
import StakeholderForm from './StakeholderForm';
import './style.css';
import { format } from 'date-fns';
import { auth } from '../config'; // Import the auth module to access the current user

const Form = ({ onSubmit, goToFirstStep }) => {
  const [testingCard, setTestingCard] = useState(false);
  const [lineGraphImage, setLineGraphImage] = useState('');
  const [confusionMatrixImage, setConfusionMatrixImage] = useState('');
  const [formDataArray, setFormDataArray] = useState([]);
  const [formData, setFormData] = useState({
    size: '',
    complexity: '',
    requirementUncertainty: '',
    timeConstraint: '',
    attainableInformation: '',
    processTime: '',
    typeOfInformation: '',
    experienceWithET: '',
    formalTraining: '',
    elicitationExperience: '',
    domainExperience: '',
    problemUnderstanding: '',
    peoplePerSection: '',
    experience: '',
    timeAvailability: '',
    location: '',
    expressiveness: '',
    participation: ''
  });

  const [projectInfo, setProjectInfo] = useState({
    title: '',
    projectDescription: '',
    projectDate: '',
    userId:''
  });

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const currentUser = auth.currentUser;
  useEffect(() => {
   
      setProjectInfo(prevInfo => ({
        ...prevInfo,
        projectDate: format(new Date(), 'yyyy-MM-dd'),
        userId: currentUser.uid // Set the user ID when the component mounts
      }));
    
  }, []);

  const handleProjectInfoChange = (e) => {
    const { name, value } = e.target;
    setProjectInfo(prevInfo => ({
      ...prevInfo,
      [name]: value
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const nextStep = () => setStep(prevStep => prevStep + 1);
  const prevStep = () => setStep(prevStep => prevStep - 1);


  const handleGenerateResult = () => {
    const formDataList = Object.keys(formData).map(key => formData[key]);
    console.log('data for AI : ',formDataList);
    setLoading(true); // Show loading screen
    fetch('http://localhost:5000/predict', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify([formDataList])
    })
    .then(response => response.json())
    .then(data => {
      console.log(data);
      if (data && data.data && Array.isArray(data.data)) {
        setTestingCard(true); // Show the testing card

        // Store the data received from the API
        setFormDataArray(data.data); // Update state with the data array
        console.log('FormDataArray:', data.data);
        setConfusionMatrixImage(data.confusion_matrix_image); // Assuming you have a state for storing the confusion matrix image
        setLineGraphImage(data.line_graph_image); // Assuming you have a state for storing the line graph image

        // Store the form data in Firebase and Excel
        storeDataInFirebaseAndExcel(data.data);
      } else {
        console.error('Unexpected response from server:', data);
        alert('Something is missing or there is a network issue. Please try again later.');
      }
    })
    .catch(error => {
      console.error('Error while fetching data:', error);
      alert('There was a network error. Please check your internet connection and try again.');
    })
    .finally(() => {
      setLoading(false); // Hide loading screen
    });
  };

  const storeDataInFirebaseAndExcel = async (formArrayData) => {
    try {
      // Prepare the data to store
      console.log(formArrayData[0]);
      const updatedData = {
        ...formArrayData[0],
        ...projectInfo,
      };
      const ExcelUpdateData={
        ...formData,
        Attribute:formArrayData[0].Attribute,
      }
      // Store data in Firebase
      const firebaseResponse = await axios.post('https://cognisense-e395e-default-rtdb.firebaseio.com/ProjectDatabase.json', updatedData);
      console.log(updatedData,'Data stored in Firebase:', firebaseResponse.data);
      // Store data in Excel
      alert('Data stored successfully in both Firebase!');
      const excelResponse = await axios.post('http://localhost:5000/api/updatedExcel',ExcelUpdateData );
      console.log('Data saved in Excel file:', excelResponse.data);

      
    } catch (error) {
      console.error('Error storing data:', error);
    }
  };

  return (
    <>
      {loading ? (
        <div className="terminal-loader">
          <div className="terminal-header">
            <div className="terminal-title">Status</div>
            <div className="terminal-controls">
              <div className="control close"></div>
              <div className="control minimize"></div>
              <div className="control maximize"></div>
            </div>
          </div>
          <div className="text">Loading...</div>
        </div>
      ) : testingCard ? (
        <div className="TestingAICard">
          <div className="content">
            <div className="back">
              <div className="back-content">
                <strong>Hover Me</strong>
              </div>
            </div>
            <div className="front">
              <div className="img">
                <div className="circle"></div>
                <div className="circle" id="right"></div>
                <div className="circle" id="bottom"></div>
              </div>
              <div className="">
                <div className="result-card">
                  <div className="title">
                    <strong>Selected Technique: {formDataArray.length > 0 && formDataArray[0].Attribute}</strong>
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
                <div className='Image-Card'>
                  <img src={`data:image/png;base64,${lineGraphImage}`} alt="Line Graph" />
                  <img src={`data:image/png;base64,${confusionMatrixImage}`} alt="Confusion Matrix" />
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        step === 1 ? (
          <div className="custome-crazy-form">
            <div className="form" style={{ flexDirection: 'column', overflow: 'hidden' }}>
              <h3 className="text-Segoe">Basic Information</h3>
              <p className="text-Segoe">About Company?</p>
              <label htmlFor="title">Title of Project</label>
              <input
                type="text"
                id="title"
                style={{ width: '75%' }}
                placeholder="Project Title"
                value={projectInfo.title}
                name="title"
                onChange={handleProjectInfoChange}
              />
              <div style={{ width: '70%', marginLeft: '50px', marginBottom: '10px' }}>
                <label htmlFor="projectDescription">Project Description</label>
                <input
                  type="text"
                  id="projectDescription"
                  placeholder="Project Description"
                  value={projectInfo.projectDescription}
                  style={{ width: '100%' }}
                  name="projectDescription"
                  onChange={handleProjectInfoChange}
                />
              </div>
              <button className="btn" style={{ width: '60%', marginLeft: '17%' }} type="button" onClick={nextStep}>
                Continue
              </button>
            </div>
          </div>
        ) : (
          step === 2 ? <ProjectDataSetForm formData={formData} handleChange={handleChange} nextStep={nextStep} prevStep={prevStep} /> :
            step === 3 ? <RequirementEngineerForm formData={formData} handleChange={handleChange} nextStep={nextStep} prevStep={prevStep} /> :
              step === 4 ? <StakeholderForm formData={formData} handleChange={handleChange} nextStep={nextStep} prevStep={prevStep} /> :
                step === 5 &&
                <div className="custome-crazy-form">
                  <div className='form row-flex'>
                    <div>
                      <h2>Review & Submit</h2>
                      <p><i>Please review the data before submitting.</i></p>
                    </div>
                    <div className='button-flex'>
                      <button className="previous" onClick={prevStep}>
                        <p>Previous</p>
                      </button>
                    </div>
                  </div>
                  <div className='mainbuttoncontiner'>
                    <button className="start-btn" type="button" onClick={handleGenerateResult}>
                      <strong>GENERATE RESULT</strong>
                      <div id="container-stars">
                        <div id="stars"></div>
                      </div>
                      <div id="glow">
                        <div className="circle"></div>
                        <div className="circle"></div>
                      </div>
                    </button>
                  </div>
                </div>
        )
      )}
    </>
  );
};

export default Form;
