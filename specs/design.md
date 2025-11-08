# Design Document

## System Architecture Overview

The Customer Information Management System follows a serverless architecture pattern using AWS services with a React frontend and Node.js backend. The system leverages DynamoDB for data persistence and API Gateway with Lambda for backend services.

## Architecture Components

### Frontend Layer
- **Technology**: React.js with local development server
- **Hosting**: Local development environment (no CloudFront)
- **Responsibilities**: User interface, form validation, API communication
- **Key Features**: Responsive design, real-time validation, error handling

### API Layer
- **Technology**: AWS API Gateway with Lambda functions
- **Runtime**: Node.js 18.x
- **Authentication**: None (prototype system)
- **Endpoints**:
  - GET /customers - List all customers
  - GET /customers/{id} - Get customer by ID
  - POST /customers - Create new customer
  - PUT /customers/{id} - Update customer
  - DELETE /customers/{id} - Delete customer

### Data Layer
- **Technology**: Amazon DynamoDB
- **Table Design**: Single table with customer records
- **Primary Key**: customer_id (UUID)
- **Attributes**: name, email, phone, address, registration_date, created_at, updated_at

## Data Model

### Customer Table Schema
```
Table Name: customers
Primary Key: customer_id (String)
Attributes:
- customer_id: String (UUID)
- name: String (required)
- email: String (required, unique)
- phone: String (optional)
- address: String (optional)
- registration_date: String (ISO date)
- created_at: String (ISO timestamp)
- updated_at: String (ISO timestamp)
```

### Global Secondary Index
```
Index Name: email-index
Partition Key: email
Purpose: Ensure email uniqueness and enable email-based queries
```

## API Design

### Customer Service Lambda Functions

#### 1. Create Customer Function
- **Handler**: createCustomer
- **Method**: POST /customers
- **Input**: Customer data (name, email, phone, address)
- **Output**: Created customer record with generated ID
- **Validation**: Email format, required fields

#### 2. Get Customers Function
- **Handler**: getCustomers
- **Method**: GET /customers
- **Query Parameters**: limit, lastKey (for pagination)
- **Output**: List of customers with pagination metadata

#### 3. Get Customer Function
- **Handler**: getCustomer
- **Method**: GET /customers/{id}
- **Input**: Customer ID path parameter
- **Output**: Single customer record or 404 error

#### 4. Update Customer Function
- **Handler**: updateCustomer
- **Method**: PUT /customers/{id}
- **Input**: Customer ID and updated data
- **Output**: Updated customer record
- **Validation**: Email format, data integrity

#### 5. Delete Customer Function
- **Handler**: deleteCustomer
- **Method**: DELETE /customers/{id}
- **Input**: Customer ID path parameter
- **Output**: Success confirmation or error

## Infrastructure as Code

### CDK Stack Components
- **DynamoDB Table**: Customer data storage with on-demand billing
- **Lambda Functions**: Five functions for CRUD operations
- **API Gateway**: REST API with CORS enabled
- **IAM Roles**: Lambda execution roles with DynamoDB permissions

### Deployment Strategy
- Single CDK stack deployment
- No CI/CD pipeline (simple deployment)
- Local development environment for frontend
- AWS services for backend infrastructure

## Security Considerations

### Data Protection
- Input sanitization in Lambda functions
- DynamoDB encryption at rest (default)
- API Gateway request validation
- Error handling without sensitive data exposure

### Access Control
- Lambda functions with minimal IAM permissions
- DynamoDB table access restricted to Lambda execution role
- CORS configuration for frontend integration

## Performance Optimization

### DynamoDB Configuration
- On-demand billing mode for automatic scaling
- Global Secondary Index for email queries
- Efficient query patterns using primary keys

### Lambda Optimization
- Minimal function size and dependencies
- Connection reuse for DynamoDB client
- Proper error handling and logging

## Monitoring and Logging

### CloudWatch Integration
- Lambda function logs and metrics
- DynamoDB performance metrics
- API Gateway request/response logging
- Error tracking and alerting

## Frontend Architecture

### React Component Structure
```
src/
├── components/
│   ├── CustomerList.js
│   ├── CustomerForm.js
│   ├── CustomerDetail.js
│   └── common/
├── services/
│   └── customerService.js
├── utils/
│   └── validation.js
└── App.js
```

### State Management
- React hooks for local state management
- Context API for global application state
- No external state management library required

### API Integration
- Axios for HTTP requests
- Error handling and loading states
- Form validation and user feedback
