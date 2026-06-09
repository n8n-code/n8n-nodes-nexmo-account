import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { balanceDescription } from './resources/balance';
import { configurationDescription } from './resources/configuration';
import { secretManagementDescription } from './resources/secret-management';

export class NexmoAccount implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'nexmo-account',
		name: 'N8nDevNexmoAccount',
		icon: { light: 'file:./nexmo-account.svg', dark: 'file:./nexmo-account.dark.svg' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'Enables users to manage their Vonage API Account by programmable means. More information is available here:',
		defaults: { name: 'nexmo-account' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevNexmoAccountApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Balance",
					"value": "Balance",
					"description": "This section shows how you can query the current balance of your account, and if you have auto-reload enabled how to trigger a top-up to your account without waiting for the next balance check."
				},
				{
					"name": "Configuration",
					"value": "Configuration",
					"description": "Manage the settings on your account"
				},
				{
					"name": "Secret Management",
					"value": "Secret Management",
					"description": "Many of the Vonage APIs are accessed using an API key and secret. It is recommended that you change or \"rotate\" your secrets from time to time for security purposes. This section provides the API interface for achieving this.\nNote: to work on secrets for your secondary accounts, you may authenticate with your primary credentials and supply the secondary API keys as URL parameters to these API endpoints."
				}
			],
			"default": ""
		},
		...balanceDescription,
		...configurationDescription,
		...secretManagementDescription
		],
	};
}
