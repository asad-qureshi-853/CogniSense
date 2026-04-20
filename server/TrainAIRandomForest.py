# Cell 1: Import necessary libraries
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix
import seaborn as sns
import matplotlib.pyplot as plt

# Cell 2: Load the dataset
file_path = "C:\\Users\\usman\\OneDrive\\Desktop\\CogniSense\\final_data_set.xlsx"
data = pd.read_excel(file_path)

# Display the first few rows of the dataframe to understand its structure
print("Initial DataFrame:")
print(data.head())

# Cell 3: Clean the data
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
print("Column names after handling missing values:")
print(data.columns)  # Verify the placeholder columns

# Handle duplicate column names by appending a suffix
data = data.loc[:, ~data.columns.duplicated()]
print("Column names after removing duplicates:")
print(data.columns)  # Verify column names after removing duplicates

# Print the cleaned dataframe to verify changes
print("Cleaned DataFrame:")
print(data.head())
# Cell 4: Handle missing values and encode categorical variables
# Fill NaN with a placeholder or use imputation strategies
data.fillna('Missing', inplace=True)

# Verify data types
print("Data types after filling missing values:")
print(data.dtypes)

# Check the data structure and content
print(data.info())
print(data.head())

# Encode categorical variables into numerical values
for column in data.columns:
    if data[column].dtype == 'object':  # Ensure we only encode non-numeric columns
        print(f'Processing column: {column}, Type: {data[column].dtype}')  # Debugging line
        data[column] = data[column].astype('category').cat.codes

# Verify the changes
print("DataFrame after encoding categorical variables:")
print(data.head())

# Ensure 'Attributes' column exists
print("Column names before preparing features and target:")
print(data.columns)

# Cell 5: Prepare features (X) and target (y)
if 'Attributes' not in data.columns:
    print("Error: 'Attributes' column not found in the dataset.")
else:
    X = data.drop('Attributes', axis=1)
    y = data['Attributes']

    # Split the data into training and testing sets
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

    
#Cell 6: Train a Random Forest classifier
rf_classifier = RandomForestClassifier(n_estimators=100, random_state=42)
rf_classifier.fit(X_train, y_train)

# Cell 7: Make predictions on the test set
y_pred = rf_classifier.predict(X_test)

# Cell 8: Print the classification report
report = classification_report(y_test, y_pred)
print("Classification Report:\n", report)
# Cell 9: Evaluate the accuracy of the classifier
accuracy = accuracy_score(y_test, y_pred)
print("Accuracy:", accuracy)

# Cell 10: Create and plot the confusion matrix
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
plt.show()

# Create a bar chart
plt.figure(figsize=(8, 6))
data['Attributes'].value_counts().plot(kind='bar')
plt.title('Distribution of Target Classes')
plt.xlabel('Classes')
plt.ylabel('Count')
plt.show()

# Create a line chart
plt.figure(figsize=(8, 6))
data['Attributes'].value_counts().sort_index().plot(kind='line', marker='o')
plt.title('Distribution of Target Classes')
plt.xlabel('Classes')
plt.ylabel('Count')
plt.show()
