# ProjectTest

This is a simple "Hello World" Flask application that can be run locally or deployed to Google Cloud.

## Running the application locally

1. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

2. **Run the application:**
   ```bash
   python main.py
   ```

   The application will be available at `http://localhost:8080`.

## Deploying to Google Cloud

1. **Build the Docker image:**
   ```bash
   docker build -t gcr.io/your-gcp-project-id/project-test .
   ```

2. **Push the Docker image to Google Container Registry:**
   ```bash
   docker push gcr.io/your-gcp-project-id/project-test
   ```

3. **Deploy the image to Cloud Run:**
   ```bash
   gcloud run deploy --image gcr.io/your-gcp-project-id/project-test --platform managed
   ```
