import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix
import seaborn as sns
import matplotlib.pyplot as plt
import numpy as np
import sys

file_path = "final_data_set.xlsx"
data = pd.read_excel(file_path)

# Display the first few rows of the dataframe to understand its structure
#print("Initial DataFrame:")
#print(data.head())
# Assuming the first row of data are column names
data.columns = data.iloc[0].str.strip()
data = data[1:]
data.reset_index(drop=True, inplace=True)

# Replace new line characters in column names
data.columns = data.columns.str.replace('\n', ' ')

# Replace new line characters in data
data.replace('\n', ' ', regex=True, inplace=True)

# Fill missing column names with placeholder
data.columns = [f'Column_{i}' if pd.isna(col) else col for i, col in enumerate(data.columns)]
#print("Column names after handling missing values:")
#print(data.columns)  # Verify the placeholder columns

# Handle duplicate column names by appending a suffix
data = data.loc[:, ~data.columns.duplicated()]
#print("Column names after removing duplicates:")
#print(data.columns)  # Verify column names after removing duplicates

# Print the cleaned dataframe to verify changes
#print("Cleaned DataFrame:")
#print(data.head())
# Fill NaN with a placeholder or use imputation strategies
data.fillna('Missing', inplace=True)

# Verify data types
#print("Data types after filling missing values:")
#print(data.dtypes)

# Check the data structure and content
#print(data.info())
#print(data.head())

# Encode categorical variables into numerical values
for column in data.columns:
    if data[column].dtype == 'object':  # Ensure we only encode non-numeric columns
        data[column] = data[column].astype('category').cat.codes

# Verify the changes
#print("DataFrame after encoding categorical variables:")
#print(data.head())
if 'Attributes' not in data.columns:
    print("Error: 'Attributes' column not found in the dataset.")
else:
    X = data.drop('Attributes', axis=1)
    y = data['Attributes']

    # Split the data into training and testing sets
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
rf_classifier = RandomForestClassifier(n_estimators=100, random_state=42)
rf_classifier.fit(X_train, y_train)
y_pred = rf_classifier.predict(X_test)
report = classification_report(y_test, y_pred)
#print("Classification Report:\n", report)
accuracy = accuracy_score(y_test, y_pred)#
#print("Accuracy:", accuracy)
cm = confusion_matrix(y_test, y_pred)

# Create a DataFrame from the confusion matrix
index = [f'Actual {i}' for i in range(cm.shape[0])]
columns = [f'Predicted {i}' for i in range(cm.shape[1])]
cm_df = pd.DataFrame(cm, index=index, columns=columns)

# Plot the confusion matrix
plt.figure(figsize=(8, 6))
sns.heatmap(cm_df, annot=True, fmt='d', cmap='Blues')
plt.title('Confusion Matrix')
plt.xlabel('Predicted Labels')
plt.ylabel('True Labels')


# Function to preprocess new input data
def preprocess_input_data(new_data):
    # Create a DataFrame with the same column names as the training data
    new_data_df = pd.DataFrame(new_data, columns=X.columns)

    # Encode categorical variables into numerical values
    for column in new_data_df.columns:
        if new_data_df[column].dtype == 'object':
            new_data_df[column] = new_data_df[column].astype('category').cat.codes

    return new_data_df





# Create a mapping of numerical codes to technique names
technique_mapping = {
    0: 'Questionnaires',
    1: 'Structured Interview',
    2: 'Open-ended / Interview',
    3: 'Brain Storming',
    4: 'Task Observation',
    5: 'Document Analysis',
    6: 'Protocol Analysis',
    7: 'Participant Observation',
    8: 'Repertory Grid',
    9: 'Nominal Group',
    10: 'Delphi Technique',
    11: 'Scenarios/Use cases',
    12: 'Prototyping',
    13: 'Focus Group',
    14: 'JAD/RAD Workshop',
    15: 'Card Sorting/Laddering'
}

# Function to translate numerical predictions to technique names
def translate_predictions(predictions):
    return [technique_mapping[pred] for pred in predictions]
# Example of new input data
new_data = [
    ['S', 'L', 'M', 'H', 'N', 'N', 'C', 'L', 'M', 'E', 'H', 'C', 'L', 'N', 'S', 'S', 'M', 'Z'],
    ['M', 'H', 'L', 'L', 'L', 'N', 'E', 'Z', 'L', 'E', 'E', 'P', 'S', 'N', 'L', 'S', 'L', 'Z'],
    ['L', 'H', 'L', 'H', 'N', 'L', 'H', 'M', 'P', 'E', 'E', 'L', 'P', 'S', 'M', 'L', 'N', 'Z'] ,
    ['S', 'M', 'M', 'L', 'H', 'E', 'C', 'H', 'H', 'P', 'N', 'G', 'E', 'S', 'S', 'H', 'M', 'Z'],
    ['S', 'M', 'M', 'L', 'H', 'E', 'C', 'H', 'H', 'P', 'N', 'G', 'E', 'S', 'S', 'H', 'M', 'Z'], # Brain Storming
    ['L', 'H', 'L', 'H', 'N', 'L', 'H', 'M', 'P', 'E', 'E', 'L', 'P', 'S', 'M', 'L', 'N', 'Z'],  # Scenarios/Use cases
    ['S', 'M', 'M', 'L', 'H', 'E', 'C', 'H', 'H', 'P', 'N', 'G', 'E', 'S', 'S', 'H', 'M', 'Z'], #Open-ended / Interview
    ['S', 'L', 'M', 'H', 'N', 'N', 'C', 'L', 'M', 'E', 'H', 'C', 'L', 'N', 'S', 'S', 'M', 'Z'], #Prototyping
    ['L', 'L', 'M', 'M', 'N', 'Z', 'H', 'M', 'L', 'E', 'L', 'G', 'P', 'S', 'L', 'H', 'M'],      #Scenarios/Use cases
    ['S', 'L', 'M', 'H', 'N', 'N', 'C', 'L', 'M', 'E', 'H', 'C', 'L', 'N', 'S', 'S', 'M', 'Z'], #Questionnaires
    ['M', 'H', 'L', 'L', 'L', 'N', 'E', 'Z', 'L', 'E', 'E', 'P', 'S', 'N', 'L', 'S', 'L', 'Z'],

]
user_input = [sys.argv[1]] # user data Coming
 
def convert_to_list(input_list):
    # Extract the string from the input list
    input_string = input_list[0]
    # Split the string by commas and return the list
    return input_string.split(',')
user_input=convert_to_list(user_input)
print('User Input : ',user_input)
# User input for Questionnaires
#user_Input = ['S', 'L', 'M', 'H', 'N', 'N', 'C', 'L', 'M', 'E', 'H', 'C', 'L', 'N', 'S', 'S', 'M', 'Z']
#Participant Observation
#user_Input = ['M', 'H', 'L', 'L', 'L', 'N', 'E', 'Z', 'L', 'E', 'E', 'P', 'S', 'N', 'L', 'S', 'L', 'Z']

# Open-ended / Interview 
# user_Input = ['S', 'M', 'M', 'L', 'H', 'E', 'C', 'H', 'H', 'P', 'N', 'G', 'E', 'S', 'S', 'H', 'M', 'Z'] 

# Append the user input to the new data
new_data.append(user_input)
# Preprocess the new input data
preprocessed_new_data = preprocess_input_data(new_data)

# Make predictions
new_predictions = rf_classifier.predict(preprocessed_new_data)

# Translate the numerical predictions to technique names
translated_new_predictions = translate_predictions(new_predictions)

# Extract the prediction for Structured Interview
structured_interview_prediction = translated_new_predictions[-1]

print("Prediction :", structured_interview_prediction)

prediction_file_path = "AI_Testing/structured_interview_prediction.txt"
with open(prediction_file_path, "w") as f:
    f.write(structured_interview_prediction)
# Generate noisy data
x = np.linspace(0, 10, 100)
y1 = np.sin(x) + np.random.normal(0, 0.5, 100)
y2 = np.cos(x) + np.random.normal(0, 0.5, 100)

# Plot the noisy data with a confusing combination of colors and markers
plt.figure(figsize=(10, 6))
plt.plot(x, y1, color='m', linestyle='--', marker='o', markersize=10, label='Data 1')
plt.plot(x, y2, color='c', linestyle='-.', marker='x', markersize=15, label='Data 2')
plt.title('Confusing Plot of Noisy Data')
plt.xlabel('X')
plt.ylabel('Y')
plt.legend()
plt.grid(True)
x = np.linspace(0, 10, 100)
y1 = np.sin(x)
y2 = np.cos(x)
y3 = np.tan(x)

# Plot the data with multiple lines, each with different line styles and colors
plt.figure(figsize=(10, 6))
plt.plot(x, y1, linestyle='-', color='b', linewidth=3, label='Sin(x)')
plt.plot(x, y2, linestyle='--', color='r', linewidth=2, label='Cos(x)')
plt.plot(x, y3, linestyle='-.', color='g', linewidth=2, label='Tan(x)')
plt.title('Line Graph')
plt.xlabel('X')
plt.ylabel('Y')
plt.legend()
plt.grid(True)


# Save the confusing plot of noisy data as an image
confusing_plot_file_path = "AI_Testing/confusing_plot.png"
plt.figure(figsize=(10, 6))
plt.plot(x, y1, color='m', linestyle='--', marker='o', markersize=10, label='Data 1')
plt.plot(x, y2, color='c', linestyle='-.', marker='x', markersize=15, label='Data 2')
plt.title('Confusing Plot of Noisy Data')
plt.xlabel('X')
plt.ylabel('Y')
plt.legend()
plt.grid(True)
plt.savefig(confusing_plot_file_path)
plt.close()

# Save the line graph as an image
line_graph_file_path = "AI_Testing/line_graph.png"
plt.figure(figsize=(10, 6))
plt.plot(x, y1, linestyle='-', color='b', linewidth=3, label='Sin(x)')
plt.plot(x, y2, linestyle='--', color='r', linewidth=2, label='Cos(x)')
plt.plot(x, y3, linestyle='-.', color='g', linewidth=2, label='Tan(x)')
plt.title('Line Graph')
plt.xlabel('X')
plt.ylabel('Y')
plt.legend()
plt.grid(True)
plt.savefig(line_graph_file_path)
plt.close()

with open("AI_Testing.txt", "a") as f:
    f.write(f"User Input: {user_input}\n")
    f.write(f"Prediction: {structured_interview_prediction}\n")
    f.write("Confusing Plot of Noisy Data saved as image\n")
    f.write("Line Graph saved as image\n")
    f.write("-" * 50 + "\n")