# Customer Management System

A full-stack customer management application built with React frontend and AWS serverless backend.

## Architecture Overview

This application consists of:
- **Frontend**: React application with TypeScript and Tailwind CSS
- **Backend**: AWS CDK infrastructure with Lambda functions and DynamoDB
- **API**: RESTful API with CRUD operations for customer management

## Project Structure

```
customer-mgmt-110820251549/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── services/        # API service layer
│   │   └── utils/           # Utility functions
│   ├── public/              # Static assets
│   └── package.json
├── backend/                 # AWS CDK infrastructure
│   ├── lib/                 # CDK stack definitions
│   ├── lambda/              # Lambda function code
│   ├── bin/                 # CDK app entry point
│   └── cdk.json
├── generated-diagrams/      # Architecture diagrams
├── specs/                   # Technical specifications
├── pricing/                 # Cost analysis
└── qr-code/                # QR code for project access
```

## Features

- **Customer Management**: Create, read, update, and delete customer records
- **Responsive UI**: Modern React interface with Tailwind CSS
- **Serverless Backend**: AWS Lambda functions with DynamoDB storage
- **RESTful API**: Clean API design with proper HTTP methods
- **Infrastructure as Code**: AWS CDK for reproducible deployments

## Technology Stack

### Frontend
- React 18 with TypeScript
- Tailwind CSS for styling
- Axios for HTTP requests
- React Router for navigation

### Backend
- AWS Lambda (Node.js)
- Amazon DynamoDB
- AWS API Gateway
- AWS CDK for infrastructure

## Getting Started

### Prerequisites
- Node.js 18+ and npm
- AWS CLI configured
- AWS CDK CLI installed

### Frontend Setup

```bash
cd frontend
npm install
npm start
```

The frontend will be available at `http://localhost:3000`

### Backend Deployment

```bash
cd backend
npm install
npm run build
cdk deploy
```

## API Endpoints

- `GET /customers` - List all customers
- `GET /customers/{id}` - Get customer by ID
- `POST /customers` - Create new customer
- `PUT /customers/{id}` - Update customer
- `DELETE /customers/{id}` - Delete customer

## Customer Data Model

```json
{
  "id": "string",
  "name": "string",
  "email": "string",
  "phone": "string",
  "address": "string",
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

## Development

### Running Tests

Frontend:
```bash
cd frontend
npm test
```

Backend:
```bash
cd backend
npm test
```

### Building for Production

Frontend:
```bash
cd frontend
npm run build
```

Backend:
```bash
cd backend
npm run build
cdk synth
```

## Deployment

The application uses AWS CDK for infrastructure deployment. The CDK stack includes:
- DynamoDB table for customer data
- Lambda functions for API operations
- API Gateway for HTTP endpoints
- IAM roles and policies

Deploy with:
```bash
cd backend
cdk deploy
```

## Cost Analysis

See `pricing/cost-analysis-report.md` for detailed cost breakdown and optimization recommendations.

## Architecture Diagrams

Architecture diagrams are available in the `generated-diagrams/` directory, including:
- System architecture overview
- AWS infrastructure diagram
- Data flow diagrams

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For questions or issues, please refer to the technical specifications in the `specs/` directory or create an issue in the repository.
