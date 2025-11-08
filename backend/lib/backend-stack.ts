import * as cdk from 'aws-cdk-lib';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as apigateway from 'aws-cdk-lib/aws-apigateway';
import * as iam from 'aws-cdk-lib/aws-iam';
import { Construct } from 'constructs';

export class CustomerMgmtStack110820251549 extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // DynamoDB Table
    const customersTable = new dynamodb.Table(this, 'CustomersTable110820251549', {
      tableName: 'customers-110820251549',
      partitionKey: { name: 'customer_id', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PROVISIONED,
      readCapacity: 5,
      writeCapacity: 5,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
    });

    // Add GSI for email uniqueness
    customersTable.addGlobalSecondaryIndex({
      indexName: 'email-index',
      partitionKey: { name: 'email', type: dynamodb.AttributeType.STRING },
      readCapacity: 5,
      writeCapacity: 5,
    });

    // Enable auto scaling
    const readScaling = customersTable.autoScaleReadCapacity({
      minCapacity: 5,
      maxCapacity: 100,
    });
    readScaling.scaleOnUtilization({
      targetUtilizationPercent: 70,
    });

    const writeScaling = customersTable.autoScaleWriteCapacity({
      minCapacity: 5,
      maxCapacity: 100,
    });
    writeScaling.scaleOnUtilization({
      targetUtilizationPercent: 70,
    });

    // Lambda Functions
    const createCustomerFn = new lambda.Function(this, 'CreateCustomer110820251549', {
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'createCustomer.handler',
      code: lambda.Code.fromAsset('lambda'),
      environment: {
        TABLE_NAME: customersTable.tableName,
      },
    });

    const getCustomersFn = new lambda.Function(this, 'GetCustomers110820251549', {
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'getCustomers.handler',
      code: lambda.Code.fromAsset('lambda'),
      environment: {
        TABLE_NAME: customersTable.tableName,
      },
    });

    const getCustomerFn = new lambda.Function(this, 'GetCustomer110820251549', {
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'getCustomer.handler',
      code: lambda.Code.fromAsset('lambda'),
      environment: {
        TABLE_NAME: customersTable.tableName,
      },
    });

    const updateCustomerFn = new lambda.Function(this, 'UpdateCustomer110820251549', {
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'updateCustomer.handler',
      code: lambda.Code.fromAsset('lambda'),
      environment: {
        TABLE_NAME: customersTable.tableName,
      },
    });

    const deleteCustomerFn = new lambda.Function(this, 'DeleteCustomer110820251549', {
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'deleteCustomer.handler',
      code: lambda.Code.fromAsset('lambda'),
      environment: {
        TABLE_NAME: customersTable.tableName,
      },
    });

    // Grant DynamoDB permissions
    customersTable.grantReadWriteData(createCustomerFn);
    customersTable.grantReadWriteData(getCustomersFn);
    customersTable.grantReadWriteData(getCustomerFn);
    customersTable.grantReadWriteData(updateCustomerFn);
    customersTable.grantReadWriteData(deleteCustomerFn);

    // API Gateway
    const api = new apigateway.RestApi(this, 'CustomerApi110820251549', {
      restApiName: 'Customer Management API',
      defaultCorsPreflightOptions: {
        allowOrigins: apigateway.Cors.ALL_ORIGINS,
        allowMethods: apigateway.Cors.ALL_METHODS,
        allowHeaders: ['*'],
      },
    });

    const customers = api.root.addResource('customers');
    const customer = customers.addResource('{id}');

    // API Gateway integrations
    customers.addMethod('POST', new apigateway.LambdaIntegration(createCustomerFn));
    customers.addMethod('GET', new apigateway.LambdaIntegration(getCustomersFn));
    customer.addMethod('GET', new apigateway.LambdaIntegration(getCustomerFn));
    customer.addMethod('PUT', new apigateway.LambdaIntegration(updateCustomerFn));
    customer.addMethod('DELETE', new apigateway.LambdaIntegration(deleteCustomerFn));

    // Output API URL
    new cdk.CfnOutput(this, 'ApiUrl', {
      value: api.url,
      description: 'Customer Management API URL',
    });
  }
}
