import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import * as ec2 from 'aws-cdk-lib/aws-ec2';
import * as rds from 'aws-cdk-lib/aws-rds';

interface RDSStackProps extends cdk.StackProps {
  vpc: ec2.Vpc;
}

export class RDSStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props: RDSStackProps) {
    super(scope, id, props);

    // RDS Instance
    
    const dbinstance = new rds.DatabaseInstance(this, 'RdsInstance', {
      vpc: props.vpc,
      vpcSubnets: {
        subnetGroupName: 'Database',
        
      },
      engine: rds.DatabaseInstanceEngine.mysql({
        version: rds.MysqlEngineVersion.VER_8_0,
      }),
      instanceType: ec2.InstanceType.of(
        ec2.InstanceClass.T3,
        ec2.InstanceSize.MICRO
      ),
      allocatedStorage: 20,
      maxAllocatedStorage: 30,
      deletionProtection: false,
      credentials: rds.Credentials.fromGeneratedSecret('admin'),
      removalPolicy: cdk.RemovalPolicy.DESTROY,
      multiAz: true,
    });


    // Tag AFTER creation
    cdk.Tags.of(dbinstance).add('Name', 'RdsInstance');

    // Output endpoint
    new cdk.CfnOutput(this, 'RdsEndpoint', {
      value: dbinstance.dbInstanceEndpointAddress,
    });
  }
}