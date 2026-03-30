#!/usr/bin/env node
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const cdk = __importStar(require("aws-cdk-lib"));
const vpc_cdk_project_stack_1 = require("../lib/vpc-cdk-project-stack");
const ec2_stack_1 = require("../lib/ec2-stack");
const rds_stack_1 = require("../lib/rds-stack");
// VPC
const app = new cdk.App();
const vpcStack = new vpc_cdk_project_stack_1.VpcCdkProjectStack(app, 'VpcCdkProjectStack', {});
// EC2
new ec2_stack_1.EC2Stack(app, 'MyEc2Stack', {
    vpc: vpcStack.vpc
});
// RDS 
new rds_stack_1.RDSStack(app, 'MyRdsStack', {
    vpc: vpcStack.vpc,
});
app.synth();
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidnBjLWNkay1wcm9qZWN0LmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsidnBjLWNkay1wcm9qZWN0LnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUNBLGlEQUFtQztBQUNuQyx3RUFBa0U7QUFDbEUsZ0RBQTRDO0FBQzVDLGdEQUE0QztBQUU1QyxNQUFNO0FBQ04sTUFBTSxHQUFHLEdBQUcsSUFBSSxHQUFHLENBQUMsR0FBRyxFQUFFLENBQUM7QUFDMUIsTUFBTSxRQUFRLEdBQUksSUFBSSwwQ0FBa0IsQ0FBQyxHQUFHLEVBQUUsb0JBQW9CLEVBQUUsRUFFbkUsQ0FBQyxDQUFDO0FBRUgsTUFBTTtBQUVOLElBQUksb0JBQVEsQ0FBQyxHQUFHLEVBQUUsWUFBWSxFQUFFO0lBQzlCLEdBQUcsRUFBRSxRQUFRLENBQUMsR0FBRztDQUNsQixDQUFDLENBQUE7QUFFRixPQUFPO0FBQ1AsSUFBSSxvQkFBUSxDQUFDLEdBQUcsRUFBRSxZQUFZLEVBQUU7SUFDOUIsR0FBRyxFQUFFLFFBQVEsQ0FBQyxHQUFHO0NBQ2xCLENBQUMsQ0FBQztBQUVILEdBQUcsQ0FBQyxLQUFLLEVBQUUsQ0FBQSIsInNvdXJjZXNDb250ZW50IjpbIiMhL3Vzci9iaW4vZW52IG5vZGVcbmltcG9ydCAqIGFzIGNkayBmcm9tICdhd3MtY2RrLWxpYic7XG5pbXBvcnQgeyBWcGNDZGtQcm9qZWN0U3RhY2sgfSBmcm9tICcuLi9saWIvdnBjLWNkay1wcm9qZWN0LXN0YWNrJztcbmltcG9ydCB7IEVDMlN0YWNrIH0gZnJvbSAnLi4vbGliL2VjMi1zdGFjayc7XG5pbXBvcnQgeyBSRFNTdGFjayB9IGZyb20gJy4uL2xpYi9yZHMtc3RhY2snO1xuXG4vLyBWUENcbmNvbnN0IGFwcCA9IG5ldyBjZGsuQXBwKCk7XG5jb25zdCB2cGNTdGFjayA9ICBuZXcgVnBjQ2RrUHJvamVjdFN0YWNrKGFwcCwgJ1ZwY0Nka1Byb2plY3RTdGFjaycsIHtcbiAgXG59KTtcblxuLy8gRUMyXG5cbm5ldyBFQzJTdGFjayhhcHAsICdNeUVjMlN0YWNrJywge1xuICB2cGM6IHZwY1N0YWNrLnZwY1xufSlcblxuLy8gUkRTIFxubmV3IFJEU1N0YWNrKGFwcCwgJ015UmRzU3RhY2snLCB7XG4gIHZwYzogdnBjU3RhY2sudnBjLFxufSk7XG5cbmFwcC5zeW50aCgpIl19