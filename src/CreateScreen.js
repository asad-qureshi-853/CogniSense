import React, { useState, useEffect } from "react";
import axios from 'axios';
import { format } from 'date-fns';
import "./CreateScreen.css";
import { auth } from './config';
import Form from './formsComponent/Form';

function Create() {
  const [projectInfo, setProjectInfo] = useState({
    title: '',
    projectDescription: '',
    projectDate: '',
    userId: ''
  });
  const [step, setStep] = useState(1);

  useEffect(() => {
    const currentUser = auth.currentUser;
    if (currentUser) {
      setProjectInfo(prevInfo => ({
        ...prevInfo,
        projectDate: format(new Date(), 'yyyy-MM-dd'),
        userId: currentUser.uid
      }));
    }
  }, []);

  const handleContinue = () => setStep(2);

  const handleBack = () => setStep(1);

  const handleProjectInfoChange = (e) => {
    const { name, value } = e.target;
    setProjectInfo(prevInfo => ({ ...prevInfo, [name]: value }));
  };

  const handleFormSubmit = async (formData) => {
    const updatedData = {
      ...projectInfo,
      ...formData
    };

    try {
      // First, update the Excel file
      await axios.post('http://localhost:5000/api/updatedExcel', formData);
      console.log('Excel updated successfully');

      // Then, store the data in Firebase
      const response = await axios.post('https://cognisense-e395e-default-rtdb.firebaseio.com/ProjectDatabase.json', updatedData);
      alert('Data stored in Firebase successfully!');
      console.log('Data stored in Firebase:', response.data);

      setProjectInfo({
        title: '',
        projectDescription: '',
        projectDate: '',
        userId: projectInfo.userId
      });
      setStep(1);
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to store data in Firebase or update Excel!');
    }
  };

  return (
    <div className="centerblock main-container scroll-auto">
      <div className="maindiv">
        <h3 className="heading"><b>Create</b></h3>
        <p className="caption">Start Creating a Project by filling up the information 🤖.</p>
        <div className="flex-container">
          <div className="descp-container text-Segoe">
            <h3 className="text-Segoe">How to start Creating a Project.</h3>
            <p className="text-Segoe">To Create a Project you just need to fill information according to your project in the given forms.</p>
          </div>

          

            <Form onSubmit={handleFormSubmit} goToFirstStep={handleBack} />
          
        </div>
      </div>
    </div>
  );
}

export default Create;
