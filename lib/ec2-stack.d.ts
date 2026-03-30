import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import * as ec2 from 'aws-cdk-lib/aws-ec2';
interface EC2StackProps extends cdk.StackProps {
    vpc: ec2.Vpc;
}
export declare class EC2Stack extends cdk.Stack {
    constructor(scope: Construct, id: string, props: EC2StackProps);
}
export {};
