import type { INodeProperties } from 'n8n-workflow';

export const noteDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Note"
					]
				}
			},
			"options": [
				{
					"name": "Get Notesbyorder Id",
					"value": "Get Notesbyorder Id",
					"action": "Get Notes by orderId",
					"description": "Retrieves notes related to a specific `orderId`.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/notes"
						}
					}
				},
				{
					"name": "New Note",
					"value": "New Note",
					"action": "Create Note",
					"description": "This endpoint creates a new note in VTEX DO. Be aware of the following limitations:\r\n\n\r- The maximum number of notes for an order is 30.\r\n\n\r- The maximum number of characters in a note's description is 2000.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/notes"
						}
					}
				},
				{
					"name": "Get Note",
					"value": "Get Note",
					"action": "Retrieve Note",
					"description": "Retrieves a given note in VTEX DO, filtering by `noteId`.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/notes/{{$parameter[\"noteId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /notes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Note"
					],
					"operation": [
						"Get Notesbyorder Id"
					]
				}
			}
		},
		{
			"displayName": "Target Id",
			"name": "target-id",
			"required": true,
			"description": "ID of the order.",
			"default": "1172452900788-01",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "target.id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Note"
					],
					"operation": [
						"Get Notesbyorder Id"
					]
				}
			}
		},
		{
			"displayName": "Per Page",
			"name": "perPage",
			"description": "Number of notes per page. Maximum: 30.",
			"default": 20,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "perPage",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Note"
					],
					"operation": [
						"Get Notesbyorder Id"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "page",
			"description": "Number of the page to be retrieved.",
			"default": 3,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Note"
					],
					"operation": [
						"Get Notesbyorder Id"
					]
				}
			}
		},
		{
			"displayName": "Accept",
			"name": "Accept",
			"required": true,
			"description": "HTTP Client Negotiation Accept Header. Indicates the types of responses the client can understand.",
			"default": "application/json",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Accept": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Note"
					],
					"operation": [
						"Get Notesbyorder Id"
					]
				}
			}
		},
		{
			"displayName": "Content Type",
			"name": "Content-Type",
			"required": true,
			"description": "Type of the content being sent.",
			"default": "application/json",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Content-Type": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Note"
					],
					"operation": [
						"Get Notesbyorder Id"
					]
				}
			}
		},
		{
			"displayName": "Reason",
			"name": "reason",
			"description": "This parameter is relevant only for PII-compliant accounts. When sending requests to this endpoint, PII-compliant accounts can use this parameter to declare the reason for requesting unmasked data. Otherwise, this endpoint will return masked PII data.",
			"default": "data-validation",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "reason",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Note"
					],
					"operation": [
						"Get Notesbyorder Id"
					]
				}
			}
		},
		{
			"displayName": "X VTEX API App Key (Header)",
			"name": "security_appkey",
			"type": "string",
			"default": "",
			"description": "API key for appKey (header: X-VTEX-API-AppKey)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-VTEX-API-AppKey": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Note"
					],
					"operation": [
						"Get Notesbyorder Id"
					]
				}
			}
		},
		{
			"displayName": "X VTEX API App Token (Header)",
			"name": "security_apptoken",
			"type": "string",
			"default": "",
			"description": "API key for appToken (header: X-VTEX-API-AppToken)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-VTEX-API-AppToken": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Note"
					],
					"operation": [
						"Get Notesbyorder Id"
					]
				}
			}
		},
		{
			"displayName": "POST /notes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Note"
					],
					"operation": [
						"New Note"
					]
				}
			}
		},
		{
			"displayName": "Accept",
			"name": "Accept",
			"required": true,
			"description": "HTTP Client Negotiation Accept Header. Indicates the types of responses the client can understand.",
			"default": "application/json",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Accept": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Note"
					],
					"operation": [
						"New Note"
					]
				}
			}
		},
		{
			"displayName": "Content Type",
			"name": "Content-Type",
			"required": true,
			"description": "Type of the content being sent.",
			"default": "application/json",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Content-Type": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Note"
					],
					"operation": [
						"New Note"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "Order ID in the marketplace is 786-09.",
			"description": "Note description. Maximum number of characters: 2000.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Note"
					],
					"operation": [
						"New Note"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Domain",
			"name": "domain",
			"type": "string",
			"default": "oms",
			"description": "Note domain.",
			"routing": {
				"send": {
					"property": "domain",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Note"
					],
					"operation": [
						"New Note"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Target",
			"name": "target",
			"type": "json",
			"default": "{\n  \"id\": \"v964735bdev-01\",\n  \"type\": \"order\",\n  \"url\": \"https://basedevmkp.vtexcommercebeta.com.br/admin/checkout/#/orders/v964741bdev-01\"\n}",
			"description": "Target.",
			"routing": {
				"send": {
					"property": "target",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Note"
					],
					"operation": [
						"New Note"
					]
				}
			}
		},
		{
			"displayName": "X VTEX API App Key (Header)",
			"name": "security_appkey",
			"type": "string",
			"default": "",
			"description": "API key for appKey (header: X-VTEX-API-AppKey)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-VTEX-API-AppKey": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Note"
					],
					"operation": [
						"New Note"
					]
				}
			}
		},
		{
			"displayName": "X VTEX API App Token (Header)",
			"name": "security_apptoken",
			"type": "string",
			"default": "",
			"description": "API key for appToken (header: X-VTEX-API-AppToken)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-VTEX-API-AppToken": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Note"
					],
					"operation": [
						"New Note"
					]
				}
			}
		},
		{
			"displayName": "GET /notes/{noteId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Note"
					],
					"operation": [
						"Get Note"
					]
				}
			}
		},
		{
			"displayName": "Accept",
			"name": "Accept",
			"required": true,
			"description": "HTTP Client Negotiation Accept Header. Indicates the types of responses the client can understand.",
			"default": "application/json",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Accept": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Note"
					],
					"operation": [
						"Get Note"
					]
				}
			}
		},
		{
			"displayName": "Content Type",
			"name": "Content-Type",
			"required": true,
			"description": "Type of the content being sent.",
			"default": "application/json",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Content-Type": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Note"
					],
					"operation": [
						"Get Note"
					]
				}
			}
		},
		{
			"displayName": "Note Id",
			"name": "noteId",
			"required": true,
			"description": "Note's ID.",
			"default": "654321cba",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Note"
					],
					"operation": [
						"Get Note"
					]
				}
			}
		},
		{
			"displayName": "Reason",
			"name": "reason",
			"description": "This parameter is relevant only for PII-compliant accounts. When sending requests to this endpoint, PII-compliant accounts can use this parameter to declare the reason for requesting unmasked data. Otherwise, this endpoint will return masked PII data.",
			"default": "data-validation",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "reason",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Note"
					],
					"operation": [
						"Get Note"
					]
				}
			}
		},
		{
			"displayName": "X VTEX API App Key (Header)",
			"name": "security_appkey",
			"type": "string",
			"default": "",
			"description": "API key for appKey (header: X-VTEX-API-AppKey)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-VTEX-API-AppKey": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Note"
					],
					"operation": [
						"Get Note"
					]
				}
			}
		},
		{
			"displayName": "X VTEX API App Token (Header)",
			"name": "security_apptoken",
			"type": "string",
			"default": "",
			"description": "API key for appToken (header: X-VTEX-API-AppToken)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-VTEX-API-AppToken": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Note"
					],
					"operation": [
						"Get Note"
					]
				}
			}
		},
];
