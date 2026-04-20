const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const xlsx = require('xlsx');
const fs = require('fs');
const { PythonShell } = require('python-shell');
const { STATUS_CODES } = require('http');
const { spawn } = require('child_process');
const { exec } = require('child_process');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

const valueToKey = {
  "Small": "S",
  "Medium": "M",
  "Large": "L",
  "Low": "L",
  "High": "H",
  "Nil": "N",
  "Lesser": "L",
  "Higher": "H",
  "New": "N",
  "Existing": "E",
  "Beginning": "B",
  "Intermediate": "I",
  "Final-Stage": "F",
  "Elementary": "E",
  "Important": "I",
  "Critical": "C",
  "Zero": "Z",
  "Novice": "N",
  "Experienced": "E",
  "Proficient": "P",
  "Partial": "P",
  "Complete": "C",
  "Single": "S",
  "Large Group": "G",
  "Little": "L",
  "Ample": "A",
  "Similar": "S",
  "Different": "D"
};

// Endpoint to trigger the training process
app.get('/api/train', (req, res) => {
  const file_path = './final_data_set.xlsx';

  let workbook;
  if (fs.existsSync(file_path)) {
    workbook = xlsx.readFile(file_path);
  } else {
    return res.status(400).send('Excel file does not exist');
  }

  let worksheet = workbook.Sheets['Sheet1'];
  if (!worksheet) {
    return res.status(400).send('Sheet not found in the Excel file');
  }

  const jsonData = xlsx.utils.sheet_to_json(worksheet, { header: 1 });

  const pyshell = new PythonShell('trainingAI.py');

  pyshell.on('message', function (message) {
    console.log(message);  // Print output from Python script
  });

  pyshell.end(function (err) {
    if (err) {
      console.error(err);
      return res.status(500).send('An error occurred during training');
    }

    // Read the generated images and reports from the new directory
    const outputDir = 'AI_Train_src';
    const confusion_matrix_image = fs.readFileSync(`${outputDir}/confusion_matrix.png`, 'base64');
    const classification_report_text = fs.readFileSync(`${outputDir}/classification_report.txt`, 'utf-8');
    const line_graph_image = fs.readFileSync(`${outputDir}/line_graph.png`, 'base64');
    const bar_chart_image = fs.readFileSync(`${outputDir}/bar_chart.png`, 'base64');

    res.status(200).send({
      confusion_matrix_image,
      classification_report_text,
      line_graph_image,
      bar_chart_image
    });
  });
});

const path = require('path'); // Add this line to import the path module

app.post('/predict', (req, res) => {
  // Extract user input from request body
  const userInput = req.body;

  // Convert user input values to keys
  const transformedInput = userInput.map(row => row.map(value => valueToKey[value] || value));

  // Join transformed input to a string for passing to Python script
  const userInputString = transformedInput;

  // Pass transformed input as a command-line argument to the Python script
  const pythonScript = 'testingAI.py';
  const command = `python ${pythonScript} ${userInputString}`;

  // Execute Python script with command-line arguments
  exec(command, (error, stdout, stderr) => {
    if (error) {
      console.error(`exec error: ${error}`);
      return res.status(500).json({ error: 'Prediction failed' });
    }

    console.log(`stdout: ${stdout}`);
    console.error(`stderr: ${stderr}`);

    // Send prediction response back to client
    const predictions = stdout.trim().split('\n');
    const keys = ["Size", "Complexity", "Requirement Uncertainty", "Time Constraint", "Attainable Information", "Process Time", "Type of Information", "Experience with ET", "Formal Training", "Elicitation Experience", "Domain Experience", "Problem Understanding", "People Per Section", "Experience", "Time Availability", "Location", "Expressiveness", "Participation", "Attributes"];

    // Read attribute from file
    const attribute = fs.readFileSync('AI_Testing/structured_interview_prediction.txt', 'utf-8');
    const responseData = userInput.map((row, rowIndex) => {
      const originalRow = row.reduce((acc, value, index) => {
        const originalValue = value; // Save original value before converting
        const key = keys[index]; // Get key from predefined list
        acc[key] = originalValue; // Set original value
        return acc;
      }, {});
    
      // Remove "Predicted Value" field
      delete originalRow["Predicted Value"];
      
      // Add attribute to each item in responseData
      originalRow["Attribute"] = attribute;
    
      return originalRow;
    });
    
    // Read images from the AI_Testing folder and encode them as Base64
    const confusionMatrixImage = fs.readFileSync('AI_Testing/confusing_plot.png', { encoding: 'base64' });
    const lineGraphImage = fs.readFileSync('AI_Testing/line_graph.png', { encoding: 'base64' });

    // Send prediction response back to client
    const responseDataWithImages = {
      data: responseData,
      confusion_matrix_image: confusionMatrixImage,
      line_graph_image: lineGraphImage
    };

    res.status(200).json(responseDataWithImages);
  });
});
  

// Endpoint to update the Excel file
app.post('/api/updatedExcel', (req, res) => {
  const data = req.body;
  const filePath = './final_data_set.xlsx';
  console.log('Data ',data);
  let workbook;
  if (fs.existsSync(filePath)) {
    workbook = xlsx.readFile(filePath);
  } else {
    return res.status(400).send('Excel file does not exist');
  }

  let worksheet = workbook.Sheets['Sheet1'];
  if (!worksheet) {
    worksheet = xlsx.utils.aoa_to_sheet([
      ["Size", "Complexity", "Requirement Uncertainty", "Time Constraint", "Attainable Information", "Process Time 1", "Type of Information", "Experience with ET", "Formal Training", "Elicitation Experience", "Domain Experience", "Problem Understanding", "People Per Section", "Experience", "Time Availability", "Location", "Expressiveness", "Participation", "Attributes"]
    ]);
  }

  const jsonData = xlsx.utils.sheet_to_json(worksheet, { header: 1 });

  const newRow = [
    valueToKey[data.size], valueToKey[data.complexity], valueToKey[data.requirementUncertainty], valueToKey[data.timeConstraint],
    valueToKey[data.attainableInformation], 'N', valueToKey[data.typeOfInformation],
    valueToKey[data.experienceWithET], valueToKey[data.formalTraining], valueToKey[data.elicitationExperience], valueToKey[data.domainExperience],
    valueToKey[data.problemUnderstanding], valueToKey[data.peoplePerSection], valueToKey[data.experience], valueToKey[data.timeAvailability],
    valueToKey[data.location], valueToKey[data.expressiveness], valueToKey[data.participation], data.Attribute
  ];

  console.log("New Row Data: ", newRow);

  if (newRow.includes(undefined)) {
    return res.status(400).send('Invalid or missing data in the form');
  }

  jsonData.push(newRow);

  const updatedWorksheet = xlsx.utils.aoa_to_sheet(jsonData);
  workbook.Sheets['Sheet1'] = updatedWorksheet;
  xlsx.writeFile(workbook, filePath);

  res.send('Data saved successfully');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
