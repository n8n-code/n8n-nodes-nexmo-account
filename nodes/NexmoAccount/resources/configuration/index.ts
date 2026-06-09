import type { INodeProperties } from 'n8n-workflow';

export const configurationDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Configuration"
					]
				}
			},
			"options": [
				{
					"name": "Register Sender",
					"value": "Register Sender",
					"action": "Register an email sender",
					"description": "Register an email sender with an API Key for using email with Verify V2.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/account/register-sender"
						}
					}
				},
				{
					"name": "Change Account Settings",
					"value": "Change Account Settings",
					"action": "Change Account Settings",
					"description": "Update the default webhook URLs associated with your account:\n  * Callback URL for incoming SMS messages\n  * Callback URL for delivery receipts\n\nNote that the URLs you provide must be valid and active. Vonage will check that they return a 200 OK response before the setting is saved.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/account/settings"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /account/register-sender",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Configuration"
					],
					"operation": [
						"Register Sender"
					]
				}
			}
		},
		{
			"displayName": "API Key",
			"name": "api_key",
			"required": true,
			"description": "Your Vonage API key. You can find this in the [dashboard](https://dashboard.nexmo.com)",
			"default": "abcd1234",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "api_key",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Configuration"
					],
					"operation": [
						"Register Sender"
					]
				}
			}
		},
		{
			"displayName": "API Secret",
			"name": "api_secret",
			"required": true,
			"description": "Your Vonage API secret. You can find this in the [dashboard](https://dashboard.nexmo.com)",
			"default": "ABCDEFGH01234abc",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "api_secret",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Configuration"
					],
					"operation": [
						"Register Sender"
					]
				}
			}
		},
		{
			"displayName": "Application Ids",
			"name": "application_ids",
			"type": "json",
			"default": "[\n  \"6ec9eb7de1d34e77ac2c0ad597c9554a\",\n  \"5dba5838689f402dba0c77957e2181f3\"\n]",
			"description": "An optional array of additional ApplicationID's that the value is to be assigned to.",
			"routing": {
				"send": {
					"property": "application_ids",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Configuration"
					],
					"operation": [
						"Register Sender"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "my-email-link",
			"description": "An optional name to be attached to this binding",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Configuration"
					],
					"operation": [
						"Register Sender"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Provider",
			"name": "provider",
			"type": "options",
			"default": "email",
			"description": "The delivery method by which the value would be assigned. Always `email`",
			"options": [
				{
					"name": "Email",
					"value": "email"
				}
			],
			"routing": {
				"send": {
					"property": "provider",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Configuration"
					],
					"operation": [
						"Register Sender"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Value",
			"name": "value",
			"type": "string",
			"default": "bob@company.com",
			"description": "The email adress to attach to the application(s)",
			"routing": {
				"send": {
					"property": "value",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Configuration"
					],
					"operation": [
						"Register Sender"
					]
				}
			}
		},
		{
			"displayName": "POST /account/settings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Configuration"
					],
					"operation": [
						"Change Account Settings"
					]
				}
			}
		},
		{
			"displayName": "API Key",
			"name": "api_key",
			"required": true,
			"description": "Your Vonage API key. You can find this in the [dashboard](https://dashboard.nexmo.com)",
			"default": "abcd1234",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "api_key",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Configuration"
					],
					"operation": [
						"Change Account Settings"
					]
				}
			}
		},
		{
			"displayName": "API Secret",
			"name": "api_secret",
			"required": true,
			"description": "Your Vonage API secret. You can find this in the [dashboard](https://dashboard.nexmo.com)",
			"default": "ABCDEFGH01234abc",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "api_secret",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Configuration"
					],
					"operation": [
						"Change Account Settings"
					]
				}
			}
		},
		{
			"displayName": "POST /account/settings<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Configuration"
					],
					"operation": [
						"Change Account Settings"
					]
				}
			}
		},
];
