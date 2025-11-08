# Customer Information Management System Cost Analysis Estimate Report

## Service Overview

Customer Information Management System is a fully managed, serverless service that allows you to This project uses multiple AWS services.. This service follows a pay-as-you-go pricing model, making it cost-effective for various workloads.

## Pricing Model

This cost analysis estimate is based on the following pricing model:
- **ON DEMAND** pricing (pay-as-you-go) unless otherwise specified
- Standard service configurations without reserved capacity or savings plans
- No caching or optimization techniques applied

## Assumptions

- Standard ON DEMAND pricing model for all services
- US East (N. Virginia) region deployment
- Node.js 18.x runtime for Lambda functions with 128MB memory allocation
- Average Lambda execution time of 200ms per function
- DynamoDB on-demand billing mode with standard storage class
- API Gateway REST API with standard request processing
- No caching or optimization applied initially
- Average customer record size of 2KB
- Email uniqueness enforced via Global Secondary Index

## Limitations and Exclusions

- Data transfer costs between regions
- CloudWatch logs storage beyond free tier
- Development and testing costs
- Frontend hosting costs (local development)
- SSL certificate costs
- Custom domain name costs
- Backup and disaster recovery costs beyond PITR
- Monitoring and alerting setup costs

## Cost Breakdown

### Unit Pricing Details

| Service | Resource Type | Unit | Price | Free Tier |
|---------|--------------|------|-------|------------|
| AWS Lambda | Requests | 1,000,000 requests | $0.20 | First 12 months: 1M requests/month and 400,000 GB-seconds/month free |
| AWS Lambda | Compute | GB-second (first 6B GB-seconds) | $0.0000166667 | First 12 months: 1M requests/month and 400,000 GB-seconds/month free |
| Amazon API Gateway | Requests | 1,000,000 requests (first 333M), $2.80 per 1,000,000 requests (next 667M) | $3.50 | No free tier for API Gateway |
| Amazon DynamoDB | Storage | GB-month (beyond 25 GB free tier) | $0.25 | First 12 months: 25 GB storage, 2.5M read requests, 1M write requests free |
| Amazon DynamoDB | Read Requests | 1,000,000 read request read requests | $0.125 | First 12 months: 25 GB storage, 2.5M read requests, 1M write requests free |
| Amazon DynamoDB | Write Requests | 1,000,000 write request write requests | $0.625 | First 12 months: 25 GB storage, 2.5M read requests, 1M write requests free |

### Cost Calculation

| Service | Usage | Calculation | Monthly Cost |
|---------|-------|-------------|-------------|
| AWS Lambda | 5 functions processing customer CRUD operations with varying monthly request volumes | {'low': 'Requests: $0.20/1M × 0.005M = $0.001, Compute: $0.0000166667 × 1,000 GB-seconds = $0.017, Total: $0.018', 'medium': 'Requests: $0.20/1M × 0.05M = $0.01, Compute: $0.0000166667 × 10,000 GB-seconds = $0.167, Total: $0.177', 'high': 'Requests: $0.20/1M × 0.5M = $0.10, Compute: $0.0000166667 × 50,000 GB-seconds = $0.833, Total: $0.933'} | $0.84 - $8.40 (Low to High usage) |
| Amazon API Gateway | REST API handling customer management requests with tiered pricing | {'low': '$3.50/1M × 0.005M requests = $0.0175', 'medium': '$3.50/1M × 0.05M requests = $0.175', 'high': '$3.50/1M × 0.5M requests = $1.75'} | $0.02 - $1.75 (Low to High usage) |
| Amazon DynamoDB | Single table with customer records, on-demand billing, and Global Secondary Index | {'low': 'Storage: Free tier covers 1 GB, Reads: Free tier covers 2,500, Writes: Free tier covers 1,250, Total: $0.00 (within free tier)', 'medium': 'Storage: Free tier covers 5 GB, Reads: $0.125/1M × 0.025M = $0.003, Writes: $0.625/1M × 0.0125M = $0.008, Total: $0.011', 'high': 'Storage: $0.25 × 0 GB (within free tier), Reads: $0.125/1M × 0.25M = $0.031, Writes: $0.625/1M × 0.125M = $0.078, Total: $0.109'} | $0.63 - $31.25 (Low to High usage) |
| **Total** | **All services** | **Sum of all calculations** | **$1.49/month** |

### Free Tier

Free tier information by service:
- **AWS Lambda**: First 12 months: 1M requests/month and 400,000 GB-seconds/month free
- **Amazon API Gateway**: No free tier for API Gateway
- **Amazon DynamoDB**: First 12 months: 25 GB storage, 2.5M read requests, 1M write requests free

## Cost Scaling with Usage

The following table illustrates how cost estimates scale with different usage levels:

| Service | Low Usage | Medium Usage | High Usage |
|---------|-----------|--------------|------------|
| AWS Lambda | $0/month | $0/month | $1/month |
| Amazon API Gateway | $0/month | $0/month | $0/month |
| Amazon DynamoDB | $0/month | $0/month | $1/month |

### Key Cost Factors

- **AWS Lambda**: 5 functions processing customer CRUD operations with varying monthly request volumes
- **Amazon API Gateway**: REST API handling customer management requests with tiered pricing
- **Amazon DynamoDB**: Single table with customer records, on-demand billing, and Global Secondary Index

## Projected Costs Over Time

The following projections show estimated monthly costs over a 12-month period based on different growth patterns:

Base monthly cost calculation:

| Service | Monthly Cost |
|---------|-------------|
| AWS Lambda | $0.84 |
| Amazon API Gateway | $0.02 |
| Amazon DynamoDB | $0.63 |
| **Total Monthly Cost** | **$1** |

| Growth Pattern | Month 1 | Month 3 | Month 6 | Month 12 |
|---------------|---------|---------|---------|----------|
| Steady | $1/mo | $1/mo | $1/mo | $1/mo |
| Moderate | $1/mo | $1/mo | $1/mo | $2/mo |
| Rapid | $1/mo | $1/mo | $2/mo | $4/mo |

* Steady: No monthly growth (1.0x)
* Moderate: 5% monthly growth (1.05x)
* Rapid: 10% monthly growth (1.1x)

## Detailed Cost Analysis

### Pricing Model

ON DEMAND


### Exclusions

- Data transfer costs between regions
- CloudWatch logs storage beyond free tier
- Development and testing costs
- Frontend hosting costs (local development)
- SSL certificate costs
- Custom domain name costs
- Backup and disaster recovery costs beyond PITR
- Monitoring and alerting setup costs

### Recommendations

#### Immediate Actions

- Start with DynamoDB on-demand billing to handle variable workloads efficiently
- Monitor Lambda function execution times and optimize memory allocation based on actual usage
- Implement API Gateway request validation to reduce unnecessary Lambda invocations
- Use DynamoDB free tier benefits during initial development and testing phases



## Cost Optimization Recommendations

### Immediate Actions

- Start with DynamoDB on-demand billing to handle variable workloads efficiently
- Monitor Lambda function execution times and optimize memory allocation based on actual usage
- Implement API Gateway request validation to reduce unnecessary Lambda invocations

### Best Practices

- Regularly review costs with AWS Cost Explorer
- Consider reserved capacity for predictable workloads
- Implement automated scaling based on demand

## Conclusion

By following the recommendations in this report, you can optimize your Customer Information Management System costs while maintaining performance and reliability. Regular monitoring and adjustment of your usage patterns will help ensure cost efficiency as your workload evolves.
