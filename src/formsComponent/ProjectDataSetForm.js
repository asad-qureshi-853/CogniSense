import React from 'react';

const options = {
  size: ["Small", "Medium", "Large"],
  complexity: ["Low", "Medium", "High"],
  requirementUncertainty: ["Low", "Medium", "High"],
  timeConstraint: ["Low", "Medium", "High"],
  attainableInformation: ["Nil", "Lesser", "Higher"],
  processTime: ["New Beginning", "Intermediate", "Final-Stage"],
  typeOfInformation: ["Elementary", "Important", "Critical"]
};

const ProjectDataSetForm = ({ formData, handleChange, nextStep, goToFirstStep }) => (
  <div className="custome-crazy-form">
    <div className='form row-flex'>
      <div>
        <h2>Project Data Set</h2>
        <p><i>Put all data relevant to Project.</i></p>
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
        <button className="previous" onClick={goToFirstStep}>
          <p>Previous</p>
        </button>
      </div>
    </div>

    {Object.keys(options).map(key => (
      <div key={key}>
        <label className='cf-label'>{key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}:</label>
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

export default ProjectDataSetForm;
