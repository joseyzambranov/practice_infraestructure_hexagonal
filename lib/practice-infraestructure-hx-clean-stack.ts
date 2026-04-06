import * as cdk from 'aws-cdk-lib/core';
import { Construct } from 'constructs';
// import * as sqs from 'aws-cdk-lib/aws-sqs';
import {Code ,Runtime,Function} from 'aws-cdk-lib/aws-lambda'
import { LambdaRestApi } from 'aws-cdk-lib/aws-apigateway';
export class PracticeInfraestructureHxCleanStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // The code that defines your stack goes here

    // example resource
    // const queue = new sqs.Queue(this, 'PracticeInfraestructureHxCleanQueue', {
    //   visibilityTimeout: cdk.Duration.seconds(300)
    // });
    const createShortUrl = new Function(this, 'createShortUrl', {
      runtime: Runtime.NODEJS_24_X,  // execution environment
      code: Code.fromAsset('dist/handler'),
      handler: 'createShortUrl.main'  // handler name
    })

    const restApi = new LambdaRestApi( this, 'MyRestAPI', { 
      handler: createShortUrl,
      proxy: false
    } );

    const shortUrlResource = restApi.root.addResource('url').addResource('create');
    shortUrlResource.addMethod('POST');;
  }
}
