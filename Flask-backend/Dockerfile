# Use an official Python image
FROM python:3.10-slim

# Set working directory inside container
WORKDIR /app

# Copy dependency file and install
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy all project files
COPY . .

# Expose port 5000 for Flask
EXPOSE 5000

# Command to run Flask app
CMD ["python", "app.py"]
