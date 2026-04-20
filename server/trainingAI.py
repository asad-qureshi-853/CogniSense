import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import classification_report, confusion_matrix
import seaborn as sns
import matplotlib.pyplot as plt
import os
import sys

# Create the directory if it doesn't exist
output_dir = 'AI_Train_src'
os.makedirs(output_dir, exist_ok=True)

# Load the dataset
file_path = "final_data_set.xlsx"
data = pd.read_excel(file_path)

# Clean the data
data.columns = data.iloc[0].str.strip()
data = data[1:]
data.reset_index(drop=True, inplace=True)
data.columns = data.columns.str.replace('\n', ' ')
data.replace('\n', ' ', regex=True, inplace=True)
data.columns = [f'Column_{i}' if pd.isna(col) else col for i, col in enumerate(data.columns)]
data = data.loc[:, ~data.columns.duplicated()]
data.fillna('Missing', inplace=True)
for column in data.columns:
    if data[column].dtype == 'object':
        data[column] = data[column].astype('category').cat.codes

# Prepare features (X) and target (y)
if 'Attributes' not in data.columns:
    print("Error: 'Attributes' column not found in the dataset.")
    sys.exit(1)
else:
    X = data.drop('Attributes', axis=1)
    y = data['Attributes']
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Train a Random Forest classifier
rf_classifier = RandomForestClassifier(n_estimators=100, random_state=42)
rf_classifier.fit(X_train, y_train)

# Make predictions on the test set
y_pred = rf_classifier.predict(X_test)

# Print the classification report and save it to a file
report = classification_report(y_test, y_pred)
print("Classification Report:\n", report)
with open(os.path.join(output_dir, 'classification_report.txt'), 'w') as f:
    f.write(report)

# Create and plot the confusion matrix
cm = confusion_matrix(y_test, y_pred)
cm_df = pd.DataFrame(cm, index=[f'Actual {i}' for i in range(cm.shape[0])],
                     columns=[f'Predicted {i}' for i in range(cm.shape[1])])

# Plot the confusion matrix and save it as an image
plt.figure(figsize=(8, 6))
sns.heatmap(cm_df, annot=True, fmt='d', cmap='Blues')
plt.title('Confusion Matrix')
plt.xlabel('Predicted Labels')
plt.ylabel('True Labels')
plt.savefig(os.path.join(output_dir, 'confusion_matrix.png'))  # Save confusion matrix as image
plt.close()  # Close the plot to avoid displaying it

# Create a bar chart and save it as an image
plt.figure(figsize=(8, 6))
data['Attributes'].value_counts().plot(kind='bar')
plt.title('Distribution of Target Classes')
plt.xlabel('Classes')
plt.ylabel('Count')
plt.savefig(os.path.join(output_dir, 'bar_chart.png'))  # Save bar chart as image
plt.close()  # Close the plot to avoid displaying it

# Create a line chart and save it as an image
plt.figure(figsize=(8, 6))
data['Attributes'].value_counts().sort_index().plot(kind='line', marker='o')
plt.title('Distribution of Target Classes')
plt.xlabel('Classes')
plt.ylabel('Count')
plt.savefig(os.path.join(output_dir, 'line_graph.png'))  # Save line graph as image
plt.close()  # Close the plot to avoid displaying it
