import type { INodeProperties } from 'n8n-workflow';

export const taskDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Task"
					]
				}
			},
			"options": [
				{
					"name": "Listtasksbyassignee",
					"value": "Listtasksbyassignee",
					"action": "List tasks",
					"description": "This endpoint allows you to filter tasks. You can choose between the following filtering options: \r\n\r\n- **Assignees:** using `assignee.email` and `status`. Example: `https://{{accountName}}.{{environment}}.com.br/api/do/tasks?assignee.email={{person@email.com}}&status={{open}}`. \r\n\r\n- **Targets:** using `targetId` and `status`. Example: `https://{{accountName}}.{{environment}}.com.br/api/do/tasks?target.id={{name}}&status={{open}}`. \r\n\r\n- **Paged tasks:** using `page`, `perPage` and `status`. Example: `https://{{accountName}}.{{environment}}.com.br/api/do/tasks?page={{1}}&perPage={{10}}&status=;{{-Closed}}`. \r\n\r\n- **Context:** using `context`, `page`, `perPage` and `status`. Example: `https://{{accountName}}.{{environment}}.com.br/api/do/tasks?context={{context}}&page={{1}}&perPage={{10}}&status={{-Closed}}`.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/tasks"
						}
					}
				},
				{
					"name": "New Task",
					"value": "New Task",
					"action": "Create Task",
					"description": "Creates a new task in VTEX DO.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/tasks"
						}
					}
				},
				{
					"name": "Get Task",
					"value": "Get Task",
					"action": "Retrieve Task",
					"description": "Retrieves a given task, filtering by `taskId`.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/tasks/{{$parameter[\"taskId\"]}}"
						}
					}
				},
				{
					"name": "Edit Task",
					"value": "Edit Task",
					"action": "Update Task",
					"description": "Updates a given task's status, for example, filtering by `taskId`.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/tasks/{{$parameter[\"taskId\"]}}"
						}
					}
				},
				{
					"name": "Add Comment",
					"value": "Add Comment",
					"action": "Add Comment on a Task",
					"description": "Adds a comment to a given task, filtering by `taskId`.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/tasks/{{$parameter[\"taskId\"]}}/comments"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /tasks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Task"
					],
					"operation": [
						"Listtasksbyassignee"
					]
				}
			}
		},
		{
			"displayName": "Assignee Email",
			"name": "assignee-email",
			"description": "If you wish to list tasks by assignee, insert the desired assignee's email and status.",
			"default": "{{assigneeEmail}}",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "assignee.email",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Task"
					],
					"operation": [
						"Listtasksbyassignee"
					]
				}
			}
		},
		{
			"displayName": "Target Id",
			"name": "target-id",
			"description": "If you wish to list tasks by target, insert the desired `targetId` and `status`.",
			"default": "{{targetId}}",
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
						"Task"
					],
					"operation": [
						"Listtasksbyassignee"
					]
				}
			}
		},
		{
			"displayName": "Context",
			"name": "context",
			"description": "If you wish to list tasks by context, insert the desired context, `page`, `perPage` and `status`.",
			"default": "{{context}}",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "context",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Task"
					],
					"operation": [
						"Listtasksbyassignee"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "page",
			"description": "If you wish to list tasks by context, also insert the desired `page`.",
			"default": "{{page}}",
			"type": "string",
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
						"Task"
					],
					"operation": [
						"Listtasksbyassignee"
					]
				}
			}
		},
		{
			"displayName": "Per Page",
			"name": "perPage",
			"description": "If you wish to list tasks by context, also insert the desired `perPage` value.",
			"default": "{{desired number per page}}",
			"type": "string",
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
						"Task"
					],
					"operation": [
						"Listtasksbyassignee"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"description": "If you wish to list tasks by context, also insert the desired `status`.",
			"default": "open",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Task"
					],
					"operation": [
						"Listtasksbyassignee"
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
						"Task"
					],
					"operation": [
						"Listtasksbyassignee"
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
						"Task"
					],
					"operation": [
						"Listtasksbyassignee"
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
						"Task"
					],
					"operation": [
						"Listtasksbyassignee"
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
						"Task"
					],
					"operation": [
						"Listtasksbyassignee"
					]
				}
			}
		},
		{
			"displayName": "POST /tasks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Task"
					],
					"operation": [
						"New Task"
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
						"Task"
					],
					"operation": [
						"New Task"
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
						"Task"
					],
					"operation": [
						"New Task"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Assignee",
			"name": "assignee",
			"type": "json",
			"default": "{\n  \"email\": \"frederico.santos@vtex.com.br\",\n  \"id\": null,\n  \"name\": null\n}",
			"routing": {
				"send": {
					"property": "assignee",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Task"
					],
					"operation": [
						"New Task"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Context",
			"name": "context",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "context",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Task"
					],
					"operation": [
						"New Task"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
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
						"Task"
					],
					"operation": [
						"New Task"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Domain",
			"name": "domain",
			"type": "string",
			"default": "",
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
						"Task"
					],
					"operation": [
						"New Task"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Due Date",
			"name": "dueDate",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "dueDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Task"
					],
					"operation": [
						"New Task"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Followers",
			"name": "followers",
			"type": "json",
			"default": "[\n  {\n    \"email\": \"alan.dantas@vtex.com.br\",\n    \"id\": null,\n    \"name\": null\n  }\n]",
			"description": "",
			"routing": {
				"send": {
					"property": "followers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Task"
					],
					"operation": [
						"New Task"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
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
						"Task"
					],
					"operation": [
						"New Task"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Parent Task Id",
			"name": "parentTaskId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "parentTaskId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Task"
					],
					"operation": [
						"New Task"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Priority",
			"name": "priority",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "priority",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Task"
					],
					"operation": [
						"New Task"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Surrogate Key",
			"name": "surrogateKey",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "surrogateKey",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Task"
					],
					"operation": [
						"New Task"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Target",
			"name": "target",
			"type": "json",
			"default": "[\n  {\n    \"id\": \"v964735bdev-01\",\n    \"type\": \"order\",\n    \"url\": \"https://basedevmkp.vtexcommercebeta.com.br/admin/checkout/#/orders/v964741bdev-01\"\n  }\n]",
			"description": "",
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
						"Task"
					],
					"operation": [
						"New Task"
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
						"Task"
					],
					"operation": [
						"New Task"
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
						"Task"
					],
					"operation": [
						"New Task"
					]
				}
			}
		},
		{
			"displayName": "GET /tasks/{taskId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Task"
					],
					"operation": [
						"Get Task"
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
						"Task"
					],
					"operation": [
						"Get Task"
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
						"Task"
					],
					"operation": [
						"Get Task"
					]
				}
			}
		},
		{
			"displayName": "Task Id",
			"name": "taskId",
			"required": true,
			"description": "Task ID.",
			"default": "123456abc",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Task"
					],
					"operation": [
						"Get Task"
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
						"Task"
					],
					"operation": [
						"Get Task"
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
						"Task"
					],
					"operation": [
						"Get Task"
					]
				}
			}
		},
		{
			"displayName": "PUT /tasks/{taskId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Task"
					],
					"operation": [
						"Edit Task"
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
						"Task"
					],
					"operation": [
						"Edit Task"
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
						"Task"
					],
					"operation": [
						"Edit Task"
					]
				}
			}
		},
		{
			"displayName": "Task Id",
			"name": "taskId",
			"required": true,
			"description": "Task ID.",
			"default": "123456abc",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Task"
					],
					"operation": [
						"Edit Task"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Status",
			"name": "status",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Task"
					],
					"operation": [
						"Edit Task"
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
						"Task"
					],
					"operation": [
						"Edit Task"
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
						"Task"
					],
					"operation": [
						"Edit Task"
					]
				}
			}
		},
		{
			"displayName": "POST /tasks/{taskId}/comments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Task"
					],
					"operation": [
						"Add Comment"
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
						"Task"
					],
					"operation": [
						"Add Comment"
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
						"Task"
					],
					"operation": [
						"Add Comment"
					]
				}
			}
		},
		{
			"displayName": "Task Id",
			"name": "taskId",
			"required": true,
			"description": "Task ID.",
			"default": "123456abc",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Task"
					],
					"operation": [
						"Add Comment"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Text",
			"name": "text",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "text",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Task"
					],
					"operation": [
						"Add Comment"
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
						"Task"
					],
					"operation": [
						"Add Comment"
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
						"Task"
					],
					"operation": [
						"Add Comment"
					]
				}
			}
		},
];
