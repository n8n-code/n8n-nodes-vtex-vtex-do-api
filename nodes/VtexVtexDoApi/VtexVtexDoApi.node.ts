import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { noteDescription } from './resources/note';
import { taskDescription } from './resources/task';

export class VtexVtexDoApi implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'vtex-vtex-do-api',
		name: 'N8nDevVtexVtexDoApi',
		icon: { light: 'file:./vtex-vtex-do-api.svg', dark: 'file:./vtex-vtex-do-api.dark.svg' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'VTEX DO is a task management system for authorized users to process orders. It is possible to control notes, and create, update, list, and retrieve tasks',
		defaults: { name: 'vtex-vtex-do-api' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevVtexVtexDoApiApi',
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
					"name": "Note",
					"value": "Note",
					"description": ""
				},
				{
					"name": "Task",
					"value": "Task",
					"description": ""
				}
			],
			"default": ""
		},
		...noteDescription,
		...taskDescription
		],
	};
}
