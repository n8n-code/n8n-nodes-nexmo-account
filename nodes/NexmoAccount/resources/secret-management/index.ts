import type { INodeProperties } from 'n8n-workflow';

export const secretManagementDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Secret Management"
					]
				}
			},
			"options": [
				{
					"name": "Retrieve API Secrets",
					"value": "Retrieve API Secrets",
					"action": "Retrieve API Secrets",
					"description": "Retrieve API Secrets",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/accounts/{{$parameter[\"api_key\"]}}/secrets"
						}
					}
				},
				{
					"name": "Create API Secret",
					"value": "Create API Secret",
					"action": "Create API Secret",
					"description": "Create API Secret",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/accounts/{{$parameter[\"api_key\"]}}/secrets"
						}
					}
				},
				{
					"name": "Revoke API Secret",
					"value": "Revoke API Secret",
					"action": "Revoke an API Secret",
					"description": "Revoke an API Secret",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/accounts/{{$parameter[\"api_key\"]}}/secrets/{{$parameter[\"secret_id\"]}}"
						}
					}
				},
				{
					"name": "Retrieve API Secret",
					"value": "Retrieve API Secret",
					"action": "Retrieve one API Secret",
					"description": "Retrieve one API Secret",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/accounts/{{$parameter[\"api_key\"]}}/secrets/{{$parameter[\"secret_id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /accounts/{api_key}/secrets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Secret Management"
					],
					"operation": [
						"Retrieve API Secrets"
					]
				}
			}
		},
		{
			"displayName": "Api Key",
			"name": "api_key",
			"required": true,
			"description": "The API key to manage secrets for",
			"default": "abcd1234",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Secret Management"
					],
					"operation": [
						"Retrieve API Secrets"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "Provide an `Authorization` header, with a value of \"Basic\" followed by the result of base64-encoding your Vonage API key and secret separated by a colon. You can find your API key and secret on the [dashboard](https://dashboard.nexmo.com) and more information is available [on the developer portal](https://developer.nexmo.com/concepts/guides/authentication#header-based-api-key-and-secret-authentication).\nIf your API key were aaa012 and your API secret were abc123456789 then your HTTP header would be: `Authorization: Basic YWFhMDEyOmFiYzEyMzQ1Njc4OQ==`",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Secret Management"
					],
					"operation": [
						"Retrieve API Secrets"
					]
				}
			}
		},
		{
			"displayName": "POST /accounts/{api_key}/secrets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Secret Management"
					],
					"operation": [
						"Create API Secret"
					]
				}
			}
		},
		{
			"displayName": "Api Key",
			"name": "api_key",
			"required": true,
			"description": "The API key to manage secrets for",
			"default": "abcd1234",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Secret Management"
					],
					"operation": [
						"Create API Secret"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Secret",
			"name": "secret",
			"type": "string",
			"default": "example-4PI-secret",
			"description": "The new secret must follow these rules:\n\n* minimum 8 characters\n* maximum 25 characters\n* minimum 1 lower case character\n* minimum 1 upper case character\n* minimum 1 digit\n",
			"routing": {
				"send": {
					"property": "secret",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Secret Management"
					],
					"operation": [
						"Create API Secret"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "Provide an `Authorization` header, with a value of \"Basic\" followed by the result of base64-encoding your Vonage API key and secret separated by a colon. You can find your API key and secret on the [dashboard](https://dashboard.nexmo.com) and more information is available [on the developer portal](https://developer.nexmo.com/concepts/guides/authentication#header-based-api-key-and-secret-authentication).\nIf your API key were aaa012 and your API secret were abc123456789 then your HTTP header would be: `Authorization: Basic YWFhMDEyOmFiYzEyMzQ1Njc4OQ==`",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Secret Management"
					],
					"operation": [
						"Create API Secret"
					]
				}
			}
		},
		{
			"displayName": "DELETE /accounts/{api_key}/secrets/{secret_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Secret Management"
					],
					"operation": [
						"Revoke API Secret"
					]
				}
			}
		},
		{
			"displayName": "Api Key",
			"name": "api_key",
			"required": true,
			"description": "The API key to manage secrets for",
			"default": "abcd1234",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Secret Management"
					],
					"operation": [
						"Revoke API Secret"
					]
				}
			}
		},
		{
			"displayName": "Secret Id",
			"name": "secret_id",
			"required": true,
			"description": "ID of the API Secret",
			"default": "01234567-aaaa-bbbb-cccc-defdefdefdef",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Secret Management"
					],
					"operation": [
						"Revoke API Secret"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "Provide an `Authorization` header, with a value of \"Basic\" followed by the result of base64-encoding your Vonage API key and secret separated by a colon. You can find your API key and secret on the [dashboard](https://dashboard.nexmo.com) and more information is available [on the developer portal](https://developer.nexmo.com/concepts/guides/authentication#header-based-api-key-and-secret-authentication).\nIf your API key were aaa012 and your API secret were abc123456789 then your HTTP header would be: `Authorization: Basic YWFhMDEyOmFiYzEyMzQ1Njc4OQ==`",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Secret Management"
					],
					"operation": [
						"Revoke API Secret"
					]
				}
			}
		},
		{
			"displayName": "GET /accounts/{api_key}/secrets/{secret_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Secret Management"
					],
					"operation": [
						"Retrieve API Secret"
					]
				}
			}
		},
		{
			"displayName": "Api Key",
			"name": "api_key",
			"required": true,
			"description": "The API key to manage secrets for",
			"default": "abcd1234",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Secret Management"
					],
					"operation": [
						"Retrieve API Secret"
					]
				}
			}
		},
		{
			"displayName": "Secret Id",
			"name": "secret_id",
			"required": true,
			"description": "ID of the API Secret",
			"default": "01234567-aaaa-bbbb-cccc-defdefdefdef",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Secret Management"
					],
					"operation": [
						"Retrieve API Secret"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "Provide an `Authorization` header, with a value of \"Basic\" followed by the result of base64-encoding your Vonage API key and secret separated by a colon. You can find your API key and secret on the [dashboard](https://dashboard.nexmo.com) and more information is available [on the developer portal](https://developer.nexmo.com/concepts/guides/authentication#header-based-api-key-and-secret-authentication).\nIf your API key were aaa012 and your API secret were abc123456789 then your HTTP header would be: `Authorization: Basic YWFhMDEyOmFiYzEyMzQ1Njc4OQ==`",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Secret Management"
					],
					"operation": [
						"Retrieve API Secret"
					]
				}
			}
		},
];
