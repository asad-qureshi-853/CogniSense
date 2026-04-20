// form.js
import React, { useState } from 'react';
import axios from 'axios';
import './component/createform.css'; // Import CSS file for styles

const options = {
  size: ["Small", "Medium", "Large"],
  complexity: ["Low", "Medium", "High"],
  requirementUncertainty: ["Low", "Medium", "High"],
  timeConstraint: ["Low", "Medium", "High"],
  attainableInformation: ["Nil", "Lesser", "Higher"],
  processTime1: ["New", "Existing"],
  processTime2: ["Beginning", "Intermediate", "Final-Stage"],
  typeOfInformation: ["Elementary", "Important", "Critical"],
  experienceWithET: ["Zero", "Low", "High"],
  formalTraining: ["Low", "Medium", "High"],
  elicitationExperience: ["Novice", "Experienced", "Proficient"],
  domainExperience: ["Novice", "Experienced", "Proficient"],
  problemUnderstanding: ["Partial", "Complete"],
  peoplePerSection: ["Single", "Large Group"],
  experience: ["Novice", "Experienced", "Proficient"],
  timeAvailability: ["Little", "Ample"],
  location: ["Similar", "Different"],
  expressiveness: ["Low", "Medium", "High"],
  participation: ["Low", "Zero", "High"],
  stakeholder: ["Low", "Medium", "High"],
  requirementEngineer: ["Low", "Medium", "High"],
  attributes: ["Low", "Medium", "High"]
};

const CreateForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    projectDataSet: '',
    requirementEngineer: '',
    stakeholder: '',
    attributes: '',
    size: '',
    complexity: '',
    requirementUncertainty: '',
    timeConstraint: '',
    attainableInformation: '',
    processTime1: '',
    processTime2: '',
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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/update-excel', formData);
      onSubmit(formData); // Pass form data to the parent component
      alert('Data submitted successfully');
    } catch (error) {
      alert('Error submitting data');
      console.log(error)
    }
  };

  const renderSelect = (label, name) => (
    <div key={name}>
      <label>{label}:</label>
      <select name={name} value={formData[name]} className='cf-select ' onChange={handleChange} required>
        <option value="">Select {label}</option>
        {options[name].map(option => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
    </div>
  );

  return (
    <div class="custome-crazy-form">
      <form onSubmit={handleSubmit} className='form row-flex'>
        <div>
          <label className='cf-label'>Project Data Set:</label>
          <input
            type="text"
            name="projectDataSet"
            value={formData.projectDataSet}
            onChange={handleChange}
            required
            className='cf-input'
          />
        </div>
        {renderSelect("Requirement Engineer", "requirementEngineer")}
        {renderSelect("Stakeholder", "stakeholder")}
        {renderSelect("Attributes", "attributes")}
        {renderSelect("Size", "size")}
        {renderSelect("Complexity", "complexity")}
        {renderSelect("Requirement Uncertainty", "requirementUncertainty")}
        {renderSelect("Time Constraint", "timeConstraint")}
        {renderSelect("Attainable Information", "attainableInformation")}
        {renderSelect("Process Time 1", "processTime1")}
        {renderSelect("Process Time 2", "processTime2")}
        {renderSelect("Type of Information", "typeOfInformation")}
        {renderSelect("Experience with ET", "experienceWithET")}
        {renderSelect("Formal Training", "formalTraining")}
        {renderSelect("Elicitation Experience", "elicitationExperience")}
        {renderSelect("Domain Experience", "domainExperience")}
        {renderSelect("Problem Understanding", "problemUnderstanding")}
        {renderSelect("People Per Section", "peoplePerSection")}
        {renderSelect("Experience", "experience")}
        {renderSelect("Time Availability", "timeAvailability")}
        {renderSelect("Location", "location")}
        {renderSelect("Expressiveness", "expressiveness")}
        {renderSelect("Participation", "participation")}
        <button className='cf-button' type="submit">Submit</button>
      </form>
    </div>
  );
};

export default CreateForm;
