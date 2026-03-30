#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib';
import { VpcCdkProjectStack } from '../lib/vpc-cdk-project-stack';
import { EC2Stack } from '../lib/ec2-stack';
import { RDSStack } from '../lib/rds-stack';

// VPC
const app = new cdk.App();
const vpcStack =  new VpcCdkProjectStack(app, 'VpcCdkProjectStack', {
  
});

// EC2

new EC2Stack(app, 'MyEc2Stack', {
  vpc: vpcStack.vpc
})

// RDS 
new RDSStack(app, 'MyRdsStack', {
  vpc: vpcStack.vpc,
});

app.synth()