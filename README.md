# Revenue Quality Sign-off

## Project Overview
This project is a production-ready quality sign-off dashboard for Week 3 Phase 2. It compares matching quality before and after monetization to confirm that paid applications did not significantly degrade job matching performance.

## Features
- MVC-style Express application
- SQLite database with auto-initialization
- REST APIs for metrics, sign-off status, and explanation data
- Responsive dark-theme dashboard with Chart.js visualization
- Pass/fail quality badge based on defined thresholds

## Folder Structure
- package.json
- server.js
- database.js
- quality.db
- README.md
- config/
- controllers/
- routes/
- services/
- utils/
- data/
- public/

## Installation
```bash
npm install
```

## Run the Application
```bash
npm start
```

Open http://localhost:10000

## API Endpoints
- GET / returns the API greeting
- GET /api/metrics returns all metrics from SQLite
- GET /api/signoff returns the quality sign-off comparison
- GET /api/explanation returns a human-readable match explanation

## How Quality Sign-off Works
The dashboard compares baseline and monetized metrics using the following rules:
- Precision drop must be less than or equal to 2%
- Recall drop must be less than or equal to 2%
- False positive rate increase must be less than or equal to 1%
- Accuracy drop must be less than or equal to 2%

If all thresholds pass, the status is PASSED. Otherwise it is FAILED.

## Screenshots Placeholder
Add screenshots to the public folder or update this section with screenshots once the UI is captured.

## Future Improvements
- Add more metric scenarios over time
- Connect to a real analytics pipeline
- Add exportable reports and historical trend charts

## Deployment Steps
1. Ensure Node.js is installed.
2. Run npm install.
3. Start the server with npm start.
4. Deploy the app to a hosting provider such as Render, Railway, or Azure App Service.
