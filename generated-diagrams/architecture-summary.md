# Customer Information Management System - Architecture Diagram

## Generated Diagram
- **File**: `customer-mgmt-architecture.png`
- **Location**: `/home/pandson/echo-architect-artifacts/customer-mgmt-110820251549/generated-diagrams/`

## Architecture Components

### Frontend Layer
- **User**: Customer interface for system interaction

### API Layer
- **API Gateway**: REST API endpoint handling all customer operations
  - GET /customers - List all customers
  - GET /customers/{id} - Get customer by ID
  - POST /customers - Create new customer
  - PUT /customers/{id} - Update customer
  - DELETE /customers/{id} - Delete customer

### Compute Layer (Lambda Functions)
- **Create Customer**: Handles customer creation with validation
- **Get Customers**: Retrieves customer list with pagination
- **Get Customer**: Fetches individual customer records
- **Update Customer**: Updates existing customer data
- **Delete Customer**: Removes customer records

### Data Layer
- **DynamoDB Customer Table**: Primary data storage
  - Primary Key: customer_id (UUID)
  - Attributes: name, email, phone, address, registration_date, created_at, updated_at
- **Email Index (GSI)**: Global Secondary Index for email uniqueness and queries

### Security & Access
- **IAM Lambda Execution Role**: Provides necessary permissions for Lambda functions to access DynamoDB

### Monitoring
- **CloudWatch**: System monitoring and metrics
- **CloudWatch Logs**: Lambda function logging

## Key Features
- Serverless architecture using AWS Lambda and DynamoDB
- RESTful API design with proper HTTP methods
- Email uniqueness enforcement via GSI
- Comprehensive logging and monitoring
- Minimal IAM permissions following security best practices
- On-demand scaling with DynamoDB and Lambda

## Data Flow
1. User requests flow through API Gateway
2. API Gateway routes to appropriate Lambda function
3. Lambda functions interact with DynamoDB for data operations
4. Email Index ensures data integrity for email fields
5. All operations are logged to CloudWatch for monitoring
