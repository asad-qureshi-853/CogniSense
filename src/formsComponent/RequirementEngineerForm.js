import React from 'react';

const options = {
  experienceWithET: ["Zero", "Low", "High"],
  formalTraining: ["Low", "Medium", "High"],
  elicitationExperience: ["Novice", "Experienced", "Proficient"],
  domainExperience: ["Novice", "Experienced", "Proficient"],
  problemUnderstanding: ["Partial", "Complete"]
};

const RequirementEngineerForm = ({ formData, handleChange, nextStep, prevStep }) => (
  <div className="custome-crazy-form">
    <div className='form row-flex '>
      <div>
        <h2>Requirement Engineer</h2>
        <p><i>Put all data relevant to Requirement Engineer.</i></p>
      </div>
      <div className='button-flex'>
        <button className="cssbuttons-io-button" onClick={nextStep}>
          NEXT
          <div className="icon">
            <svg height="24" width="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 0h24v24H0z" fill="none"></path>
              <path d="M16.172 11l-5.364-5.364 1.414-1.414L20 12l-7.778 7.778-1.414-1.414L16.172 13H4v-2z" fill="currentColor"></path>
            </svg>
          </div>
        </button>
        <button onClick={prevStep} className="previous">
          <p>Previous</p>
        </button>
      </div>
    </div>

    {Object.keys(options).map(key => (
      <div key={key}>
        <label>{key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}:</label>
        <select name={key} value={formData[key]} onChange={handleChange} required>
          <option value="">Select {key.replace(/([A-Z])/g, ' $1')}</option>
          {options[key].map(option => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
      </div>
    ))}
  </div>
);

export default RequirementEngineerForm;
