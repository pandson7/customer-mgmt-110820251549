#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib';
import { CustomerMgmtStack110820251549 } from '../lib/backend-stack';

const app = new cdk.App();
new CustomerMgmtStack110820251549(app, 'CustomerMgmtStack110820251549', {});
