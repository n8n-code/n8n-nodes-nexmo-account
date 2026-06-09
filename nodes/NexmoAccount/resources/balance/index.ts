import type { INodeProperties } from 'n8n-workflow';

export const balanceDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Balance"
					]
				}
			},
			"options": [
				{
					"name": "Get Account Balance",
					"value": "Get Account Balance",
					"action": "Get Account Balance",
					"description": "Retrieve the current balance of your Vonage API account",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/account/get-balance"
						}
					}
				},
				{
					"name": "Top Up Account Balance",
					"value": "Top Up Account Balance",
					"action": "Top Up Account Balance",
					"description": "You can top up your account using this API when you have enabled auto-reload in the dashboard. The amount added by the top-up operation will be the same amount as was added in the payment when auto-reload was enabled.\nYour account balance is checked every 5-10 minutes and if it falls below the threshold and auto-reload is enabled, then it will be topped up automatically. Use this endpoint  if you need to top up at times when your credit may be exhausted more quickly than the auto-reload may occur.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/account/top-up"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /account/get-balance",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Balance"
					],
					"operation": [
						"Get Account Balance"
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
						"Balance"
					],
					"operation": [
						"Get Account Balance"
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
						"Balance"
					],
					"operation": [
						"Get Account Balance"
					]
				}
			}
		},
		{
			"displayName": "POST /account/top-up",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Balance"
					],
					"operation": [
						"Top Up Account Balance"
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
						"Balance"
					],
					"operation": [
						"Top Up Account Balance"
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
						"Balance"
					],
					"operation": [
						"Top Up Account Balance"
					]
				}
			}
		},
		{
			"displayName": "POST /account/top-up<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Balance"
					],
					"operation": [
						"Top Up Account Balance"
					]
				}
			}
		},
];
