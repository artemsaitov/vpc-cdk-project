# Welcome to your CDK TypeScript project
WS CDK 3-Tier Architecture (TypeScript)

This project demonstrates how to build a simple 3-tier cloud architecture using AWS CDK with TypeScript.

🚀 Architecture Overview

The infrastructure includes:

VPC with CIDR 10.0.0.0/16
2 Availability Zones
Public subnets (Internet Gateway access)
Private isolated subnets for EC2 instances
Dedicated database subnets for RDS
EC2 instances deployed across AZs
MySQL RDS instance (Multi-AZ enabled)
🧱 Stacks
VPC Stack → Defines networking (subnets, routing, IGW)
EC2 Stack → Deploys compute resources in private subnets
RDS Stack → Deploys Multi-AZ database in isolated subnets
🛠️ Tech Stack
AWS CDK
TypeScript
Amazon EC2
Amazon RDS (MySQL)
Amazon VPC
▶️ How to Deploy
# Install dependencies
npm install

# Bootstrap CDK (first time only)
cdk bootstrap

# Deploy all stacks
cdk deploy

# Destroy resources when done (to avoid charges)
cdk destroy
⚠️ Notes
RDS is configured with RemovalPolicy.DESTROY (not for production)
Credentials are generated automatically using AWS Secrets Manager
No NAT Gateway (private subnets are isolated)
📚 What This Project Demonstrates
Infrastructure as Code using AWS CDK
Multi-stack architecture design
Resource sharing between stacks
High availability with Multi-AZ setup
Secure infrastructure (private subnets, isolated DB)