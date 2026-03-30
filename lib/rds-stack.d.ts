import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import * as ec2 from 'aws-cdk-lib/aws-ec2';
interface RDSStackProps extends cdk.StackProps {
    vpc: ec2.Vpc;
}
export declare class RDSStack extends cdk.Stack {
    constructor(scope: Construct, id: string, props: RDSStackProps);
}
export {};
