# DisasterWatch AI Project

DisasterWatch AI is a real-time disaster monitoring and alert dashboard designed to help visualize and track critical events as they unfold. The application aggregates data, provides insights into disaster trends, and is built with a scalable architecture that supports future AI-driven analysis and prediction.

---

## Project Overview

Natural disasters such as earthquakes, floods, and storms occur unpredictably and can cause significant damage to life and property. DisasterWatch AI aims to offer a centralized platform that:

- Collects and displays real-time disaster data
- Provides visualization and alerting features
- Offers foundational structure for AI-based trend analysis

This project serves both as a **practical analytics dashboard** and a basis for advancing into AI-enabled forecasting of disaster events.

---

## Features

- Interactive web dashboard for disaster event data
- Real-time data visualization for critical metrics
- Scalable backend structure to support future AI models
- Modular architecture to add additional data sources
- Ready for integration with alerting and notification systems

---

## Tech Stack

### Frontend
- Next.js (React-based framework for fast SSR and SPA experience)
- Tailwind CSS (optional depending on your UI)
- TypeScript (for type safety)

### Backend / Data
- Node.js / Express (API backend)
- Appwrite (data storage)
- External APIs for disaster and environmental data ingestion

### AI & Automation
- Python scripts or functions (for future predictive model integrations)

---



## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- MongoDB instance running locally or cloud
- APIs or data sources for disaster events

### Clone repository
git clone https://github.com/AyushSonar-dev/DisasterWatch-AI-Project.git
cd DisasterWatch-AI-Project

### Install dependencies
npm install

### Run development server
npm run dev

## Environment Variables
Appwrite Configuration

NEXT_PUBLIC_APPWRITE_PROJECT_ID=your_appwrite_project_id
NEXT_PUBLIC_APPWRITE_ENDPOINT=https://your_appwrite_endpoint/v1
NEXT_PUBLIC_APPWRITE_BUCKET_ID=your_appwrite_bucket_id
NEXT_PUBLIC_APPWRITE_DATABASE_ID=your_appwrite_database_id
NEXT_PUBLIC_APPWRITE_USER_ID=your_appwrite_user_collection_id
NEXT_PUBLIC_APPWRITE_POSTS_ID=your_appwrite_posts_collection_id

AI / ML

HUGGINGFACE_API_KEY=your_huggingface_api_key

## Use Cases

Real-time disaster tracking and decision support

Educational tool for disaster analytics

Dashboard for civic and rescue teams

## Author

Ayush Sonar
GitHub: https://github.com/AyushSonar-dev

