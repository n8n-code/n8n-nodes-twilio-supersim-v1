import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "List Esim Profile",
					"value": "List Esim Profile",
					"action": "List Esim Profile",
					"description": "Retrieve a list of eSIM Profiles.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/ESimProfiles"
						}
					}
				},
				{
					"name": "Create Esim Profile",
					"value": "Create Esim Profile",
					"action": "Create Esim Profile",
					"description": "Order an eSIM Profile.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/ESimProfiles"
						}
					}
				},
				{
					"name": "Fetch Esim Profile",
					"value": "Fetch Esim Profile",
					"action": "Fetch Esim Profile",
					"description": "Fetch an eSIM Profile.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/ESimProfiles/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "List Fleet",
					"value": "List Fleet",
					"action": "List Fleet",
					"description": "Retrieve a list of Fleets from your account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Fleets"
						}
					}
				},
				{
					"name": "Create Fleet",
					"value": "Create Fleet",
					"action": "Create Fleet",
					"description": "Create a Fleet",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/Fleets"
						}
					}
				},
				{
					"name": "Fetch Fleet",
					"value": "Fetch Fleet",
					"action": "Fetch Fleet",
					"description": "Fetch a Fleet instance from your account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Fleets/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Update Fleet",
					"value": "Update Fleet",
					"action": "Update Fleet",
					"description": "Updates the given properties of a Super SIM Fleet instance from your account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/Fleets/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "List Ip Command",
					"value": "List Ip Command",
					"action": "List Ip Command",
					"description": "Retrieve a list of IP Commands from your account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/IpCommands"
						}
					}
				},
				{
					"name": "Create Ip Command",
					"value": "Create Ip Command",
					"action": "Create Ip Command",
					"description": "Send an IP Command to a Super SIM.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/IpCommands"
						}
					}
				},
				{
					"name": "Fetch Ip Command",
					"value": "Fetch Ip Command",
					"action": "Fetch Ip Command",
					"description": "Fetch IP Command instance from your account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/IpCommands/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "List Network Access Profile",
					"value": "List Network Access Profile",
					"action": "List Network Access Profile",
					"description": "Retrieve a list of Network Access Profiles from your account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/NetworkAccessProfiles"
						}
					}
				},
				{
					"name": "Create Network Access Profile",
					"value": "Create Network Access Profile",
					"action": "Create Network Access Profile",
					"description": "Create a new Network Access Profile",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/NetworkAccessProfiles"
						}
					}
				},
				{
					"name": "List Network Access Profile Network",
					"value": "List Network Access Profile Network",
					"action": "List Network Access Profile Network",
					"description": "Retrieve a list of Network Access Profile resource's Network resource.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/NetworkAccessProfiles/{{$parameter[\"NetworkAccessProfileSid\"]}}/Networks"
						}
					}
				},
				{
					"name": "Create Network Access Profile Network",
					"value": "Create Network Access Profile Network",
					"action": "Create Network Access Profile Network",
					"description": "Add a Network resource to the Network Access Profile resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/NetworkAccessProfiles/{{$parameter[\"NetworkAccessProfileSid\"]}}/Networks"
						}
					}
				},
				{
					"name": "Delete Network Access Profile Network",
					"value": "Delete Network Access Profile Network",
					"action": "Delete Network Access Profile Network",
					"description": "Remove a Network resource from the Network Access Profile resource's.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/NetworkAccessProfiles/{{$parameter[\"NetworkAccessProfileSid\"]}}/Networks/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Fetch Network Access Profile Network",
					"value": "Fetch Network Access Profile Network",
					"action": "Fetch Network Access Profile Network",
					"description": "Fetch a Network Access Profile resource's Network resource.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/NetworkAccessProfiles/{{$parameter[\"NetworkAccessProfileSid\"]}}/Networks/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Fetch Network Access Profile",
					"value": "Fetch Network Access Profile",
					"action": "Fetch Network Access Profile",
					"description": "Fetch a Network Access Profile instance from your account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/NetworkAccessProfiles/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Update Network Access Profile",
					"value": "Update Network Access Profile",
					"action": "Update Network Access Profile",
					"description": "Updates the given properties of a Network Access Profile in your account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/NetworkAccessProfiles/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "List Network",
					"value": "List Network",
					"action": "List Network",
					"description": "Retrieve a list of Network resources.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Networks"
						}
					}
				},
				{
					"name": "Fetch Network",
					"value": "Fetch Network",
					"action": "Fetch Network",
					"description": "Fetch a Network resource.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Networks/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "List Settings Update",
					"value": "List Settings Update",
					"action": "List Settings Update",
					"description": "Retrieve a list of Settings Updates.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/SettingsUpdates"
						}
					}
				},
				{
					"name": "List Sim",
					"value": "List Sim",
					"action": "List Sim",
					"description": "Retrieve a list of Super SIMs from your account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Sims"
						}
					}
				},
				{
					"name": "Create Sim",
					"value": "Create Sim",
					"action": "Create Sim",
					"description": "Register a Super SIM to your Account",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/Sims"
						}
					}
				},
				{
					"name": "Fetch Sim",
					"value": "Fetch Sim",
					"action": "Fetch Sim",
					"description": "Fetch a Super SIM instance from your account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Sims/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Update Sim",
					"value": "Update Sim",
					"action": "Update Sim",
					"description": "Updates the given properties of a Super SIM instance from your account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/Sims/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "List Billing Period",
					"value": "List Billing Period",
					"action": "List Billing Period",
					"description": "Retrieve a list of Billing Periods for a Super SIM.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Sims/{{$parameter[\"SimSid\"]}}/BillingPeriods"
						}
					}
				},
				{
					"name": "List Sim Ip Address",
					"value": "List Sim Ip Address",
					"action": "List Sim Ip Address",
					"description": "Retrieve a list of IP Addresses for the given Super SIM.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Sims/{{$parameter[\"SimSid\"]}}/IpAddresses"
						}
					}
				},
				{
					"name": "List Sms Command",
					"value": "List Sms Command",
					"action": "List Sms Command",
					"description": "Retrieve a list of SMS Commands from your account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/SmsCommands"
						}
					}
				},
				{
					"name": "Create Sms Command",
					"value": "Create Sms Command",
					"action": "Create Sms Command",
					"description": "Send SMS Command to a Sim.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/SmsCommands"
						}
					}
				},
				{
					"name": "Fetch Sms Command",
					"value": "Fetch Sms Command",
					"action": "Fetch Sms Command",
					"description": "Fetch SMS Command instance from your account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/SmsCommands/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "List Usage Record",
					"value": "List Usage Record",
					"action": "List Usage Record",
					"description": "List UsageRecords",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/UsageRecords"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v1/ESimProfiles",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Esim Profile"
					]
				}
			}
		},
		{
			"displayName": "Eid",
			"name": "Eid",
			"description": "List the eSIM Profiles that have been associated with an EId.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Eid",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Esim Profile"
					]
				}
			}
		},
		{
			"displayName": "Sim Sid",
			"name": "SimSid",
			"description": "Find the eSIM Profile resource related to a [Sim](https://www.twilio.com/docs/wireless/api/sim-resource) resource by providing the SIM SID. Will always return an array with either 1 or 0 records.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "SimSid",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Esim Profile"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "Status",
			"description": "List the eSIM Profiles that are in a given status.",
			"default": "new",
			"type": "options",
			"options": [
				{
					"name": "New",
					"value": "new"
				},
				{
					"name": "Reserving",
					"value": "reserving"
				},
				{
					"name": "Available",
					"value": "available"
				},
				{
					"name": "Downloaded",
					"value": "downloaded"
				},
				{
					"name": "Installed",
					"value": "installed"
				},
				{
					"name": "Failed",
					"value": "failed"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Esim Profile"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Esim Profile"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Esim Profile"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Esim Profile"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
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
						"Default"
					],
					"operation": [
						"List Esim Profile"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/ESimProfiles",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Esim Profile"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/ESimProfiles<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Esim Profile"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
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
						"Default"
					],
					"operation": [
						"Create Esim Profile"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/ESimProfiles/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Esim Profile"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the eSIM Profile resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Esim Profile"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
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
						"Default"
					],
					"operation": [
						"Fetch Esim Profile"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Fleets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Fleet"
					]
				}
			}
		},
		{
			"displayName": "Network Access Profile",
			"name": "NetworkAccessProfile",
			"description": "The SID or unique name of the Network Access Profile that controls which cellular networks the Fleet's SIMs can connect to.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NetworkAccessProfile",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Fleet"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Fleet"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Fleet"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Fleet"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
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
						"Default"
					],
					"operation": [
						"List Fleet"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Fleets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Fleet"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Fleets<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Fleet"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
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
						"Default"
					],
					"operation": [
						"Create Fleet"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Fleets/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Fleet"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Fleet resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Fleet"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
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
						"Default"
					],
					"operation": [
						"Fetch Fleet"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Fleets/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Fleet"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Fleet resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Fleet"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Fleets/{Sid}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Fleet"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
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
						"Default"
					],
					"operation": [
						"Update Fleet"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/IpCommands",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Ip Command"
					]
				}
			}
		},
		{
			"displayName": "Sim",
			"name": "Sim",
			"description": "The SID or unique name of the Sim resource that IP Command was sent to or from.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Sim",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Ip Command"
					]
				}
			}
		},
		{
			"displayName": "Sim Iccid",
			"name": "SimIccid",
			"description": "The ICCID of the Sim resource that IP Command was sent to or from.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "SimIccid",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Ip Command"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "Status",
			"description": "The status of the IP Command. Can be: `queued`, `sent`, `received` or `failed`. See the [IP Command Status Values](https://www.twilio.com/docs/wireless/api/ipcommand-resource#status-values) for a description of each.",
			"default": "queued",
			"type": "options",
			"options": [
				{
					"name": "Queued",
					"value": "queued"
				},
				{
					"name": "Sent",
					"value": "sent"
				},
				{
					"name": "Received",
					"value": "received"
				},
				{
					"name": "Failed",
					"value": "failed"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Ip Command"
					]
				}
			}
		},
		{
			"displayName": "Direction",
			"name": "Direction",
			"description": "The direction of the IP Command. Can be `to_sim` or `from_sim`. The value of `to_sim` is synonymous with the term `mobile terminated`, and `from_sim` is synonymous with the term `mobile originated`.",
			"default": "to_sim",
			"type": "options",
			"options": [
				{
					"name": "To Sim",
					"value": "to_sim"
				},
				{
					"name": "From Sim",
					"value": "from_sim"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Direction",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Ip Command"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Ip Command"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Ip Command"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Ip Command"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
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
						"Default"
					],
					"operation": [
						"List Ip Command"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/IpCommands",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Ip Command"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/IpCommands<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Ip Command"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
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
						"Default"
					],
					"operation": [
						"Create Ip Command"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/IpCommands/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Ip Command"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the IP Command resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Ip Command"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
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
						"Default"
					],
					"operation": [
						"Fetch Ip Command"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/NetworkAccessProfiles",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Network Access Profile"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Network Access Profile"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Network Access Profile"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Network Access Profile"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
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
						"Default"
					],
					"operation": [
						"List Network Access Profile"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/NetworkAccessProfiles",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Network Access Profile"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/NetworkAccessProfiles<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Network Access Profile"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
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
						"Default"
					],
					"operation": [
						"Create Network Access Profile"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/NetworkAccessProfiles/{NetworkAccessProfileSid}/Networks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Network Access Profile Network"
					]
				}
			}
		},
		{
			"displayName": "Network Access Profile Sid",
			"name": "NetworkAccessProfileSid",
			"required": true,
			"description": "The unique string that identifies the Network Access Profile resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Network Access Profile Network"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Network Access Profile Network"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Network Access Profile Network"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Network Access Profile Network"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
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
						"Default"
					],
					"operation": [
						"List Network Access Profile Network"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/NetworkAccessProfiles/{NetworkAccessProfileSid}/Networks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Network Access Profile Network"
					]
				}
			}
		},
		{
			"displayName": "Network Access Profile Sid",
			"name": "NetworkAccessProfileSid",
			"required": true,
			"description": "The unique string that identifies the Network Access Profile resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Network Access Profile Network"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/NetworkAccessProfiles/{NetworkAccessProfileSid}/Networks<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Network Access Profile Network"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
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
						"Default"
					],
					"operation": [
						"Create Network Access Profile Network"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/NetworkAccessProfiles/{NetworkAccessProfileSid}/Networks/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Network Access Profile Network"
					]
				}
			}
		},
		{
			"displayName": "Network Access Profile Sid",
			"name": "NetworkAccessProfileSid",
			"required": true,
			"description": "The unique string that identifies the Network Access Profile resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Network Access Profile Network"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Network resource to be removed from the Network Access Profile resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Network Access Profile Network"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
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
						"Default"
					],
					"operation": [
						"Delete Network Access Profile Network"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/NetworkAccessProfiles/{NetworkAccessProfileSid}/Networks/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Network Access Profile Network"
					]
				}
			}
		},
		{
			"displayName": "Network Access Profile Sid",
			"name": "NetworkAccessProfileSid",
			"required": true,
			"description": "The unique string that identifies the Network Access Profile resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Network Access Profile Network"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Network resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Network Access Profile Network"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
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
						"Default"
					],
					"operation": [
						"Fetch Network Access Profile Network"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/NetworkAccessProfiles/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Network Access Profile"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Network Access Profile resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Network Access Profile"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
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
						"Default"
					],
					"operation": [
						"Fetch Network Access Profile"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/NetworkAccessProfiles/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Network Access Profile"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Network Access Profile to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Network Access Profile"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/NetworkAccessProfiles/{Sid}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Network Access Profile"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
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
						"Default"
					],
					"operation": [
						"Update Network Access Profile"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Networks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Network"
					]
				}
			}
		},
		{
			"displayName": "Iso Country",
			"name": "IsoCountry",
			"description": "The [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the Network resources to read.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "IsoCountry",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Network"
					]
				}
			}
		},
		{
			"displayName": "Mcc",
			"name": "Mcc",
			"description": "The 'mobile country code' of a country. Network resources with this `mcc` in their `identifiers` will be read.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Mcc",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Network"
					]
				}
			}
		},
		{
			"displayName": "Mnc",
			"name": "Mnc",
			"description": "The 'mobile network code' of a mobile operator network. Network resources with this `mnc` in their `identifiers` will be read.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Mnc",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Network"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Network"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Network"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Network"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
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
						"Default"
					],
					"operation": [
						"List Network"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Networks/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Network"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Network resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Network"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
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
						"Default"
					],
					"operation": [
						"Fetch Network"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/SettingsUpdates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Settings Update"
					]
				}
			}
		},
		{
			"displayName": "Sim",
			"name": "Sim",
			"description": "Filter the Settings Updates by a Super SIM's SID or UniqueName.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Sim",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Settings Update"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "Status",
			"description": "Filter the Settings Updates by status. Can be `scheduled`, `in-progress`, `successful`, or `failed`.",
			"default": "scheduled",
			"type": "options",
			"options": [
				{
					"name": "Scheduled",
					"value": "scheduled"
				},
				{
					"name": "In Progress",
					"value": "in-progress"
				},
				{
					"name": "Successful",
					"value": "successful"
				},
				{
					"name": "Failed",
					"value": "failed"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Settings Update"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Settings Update"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Settings Update"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Settings Update"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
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
						"Default"
					],
					"operation": [
						"List Settings Update"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Sims",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sim"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "Status",
			"description": "The status of the Sim resources to read. Can be `new`, `ready`, `active`, `inactive`, or `scheduled`.",
			"default": "new",
			"type": "options",
			"options": [
				{
					"name": "New",
					"value": "new"
				},
				{
					"name": "Ready",
					"value": "ready"
				},
				{
					"name": "Active",
					"value": "active"
				},
				{
					"name": "Inactive",
					"value": "inactive"
				},
				{
					"name": "Scheduled",
					"value": "scheduled"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sim"
					]
				}
			}
		},
		{
			"displayName": "Fleet",
			"name": "Fleet",
			"description": "The SID or unique name of the Fleet to which a list of Sims are assigned.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Fleet",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sim"
					]
				}
			}
		},
		{
			"displayName": "Iccid",
			"name": "Iccid",
			"description": "The [ICCID](https://en.wikipedia.org/wiki/Subscriber_identity_module#ICCID) associated with a Super SIM to filter the list by. Passing this parameter will always return a list containing zero or one SIMs.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Iccid",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sim"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sim"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sim"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sim"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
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
						"Default"
					],
					"operation": [
						"List Sim"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Sims",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sim"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Sims<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sim"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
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
						"Default"
					],
					"operation": [
						"Create Sim"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Sims/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sim"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Sim resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sim"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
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
						"Default"
					],
					"operation": [
						"Fetch Sim"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Sims/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sim"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Sim resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sim"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Sims/{Sid}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sim"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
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
						"Default"
					],
					"operation": [
						"Update Sim"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Sims/{SimSid}/BillingPeriods",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Billing Period"
					]
				}
			}
		},
		{
			"displayName": "Sim Sid",
			"name": "SimSid",
			"required": true,
			"description": "The SID of the Super SIM to list Billing Periods for.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Billing Period"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Billing Period"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Billing Period"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Billing Period"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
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
						"Default"
					],
					"operation": [
						"List Billing Period"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Sims/{SimSid}/IpAddresses",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sim Ip Address"
					]
				}
			}
		},
		{
			"displayName": "Sim Sid",
			"name": "SimSid",
			"required": true,
			"description": "The SID of the Super SIM to list IP Addresses for.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sim Ip Address"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sim Ip Address"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sim Ip Address"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sim Ip Address"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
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
						"Default"
					],
					"operation": [
						"List Sim Ip Address"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/SmsCommands",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sms Command"
					]
				}
			}
		},
		{
			"displayName": "Sim",
			"name": "Sim",
			"description": "The SID or unique name of the Sim resource that SMS Command was sent to or from.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Sim",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sms Command"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "Status",
			"description": "The status of the SMS Command. Can be: `queued`, `sent`, `delivered`, `received` or `failed`. See the [SMS Command Status Values](https://www.twilio.com/docs/iot/supersim/api/smscommand-resource#status-values) for a description of each.",
			"default": "queued",
			"type": "options",
			"options": [
				{
					"name": "Queued",
					"value": "queued"
				},
				{
					"name": "Sent",
					"value": "sent"
				},
				{
					"name": "Delivered",
					"value": "delivered"
				},
				{
					"name": "Received",
					"value": "received"
				},
				{
					"name": "Failed",
					"value": "failed"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sms Command"
					]
				}
			}
		},
		{
			"displayName": "Direction",
			"name": "Direction",
			"description": "The direction of the SMS Command. Can be `to_sim` or `from_sim`. The value of `to_sim` is synonymous with the term `mobile terminated`, and `from_sim` is synonymous with the term `mobile originated`.",
			"default": "to_sim",
			"type": "options",
			"options": [
				{
					"name": "To Sim",
					"value": "to_sim"
				},
				{
					"name": "From Sim",
					"value": "from_sim"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Direction",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sms Command"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sms Command"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sms Command"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sms Command"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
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
						"Default"
					],
					"operation": [
						"List Sms Command"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/SmsCommands",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sms Command"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/SmsCommands<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sms Command"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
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
						"Default"
					],
					"operation": [
						"Create Sms Command"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/SmsCommands/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sms Command"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the SMS Command resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sms Command"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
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
						"Default"
					],
					"operation": [
						"Fetch Sms Command"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/UsageRecords",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record"
					]
				}
			}
		},
		{
			"displayName": "Sim",
			"name": "Sim",
			"description": "SID or unique name of a Sim resource. Only show UsageRecords representing usage incurred by this Super SIM.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Sim",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record"
					]
				}
			}
		},
		{
			"displayName": "Fleet",
			"name": "Fleet",
			"description": "SID or unique name of a Fleet resource. Only show UsageRecords representing usage for Super SIMs belonging to this Fleet resource at the time the usage occurred.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Fleet",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record"
					]
				}
			}
		},
		{
			"displayName": "Network",
			"name": "Network",
			"description": "SID of a Network resource. Only show UsageRecords representing usage on this network.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Network",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record"
					]
				}
			}
		},
		{
			"displayName": "Iso Country",
			"name": "IsoCountry",
			"description": "Alpha-2 ISO Country Code. Only show UsageRecords representing usage in this country.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "IsoCountry",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record"
					]
				}
			}
		},
		{
			"displayName": "Group",
			"name": "Group",
			"description": "Dimension over which to aggregate usage records. Can be: `sim`, `fleet`, `network`, `isoCountry`. Default is to not aggregate across any of these dimensions, UsageRecords will be aggregated into the time buckets described by the `Granularity` parameter.",
			"default": "sim",
			"type": "options",
			"options": [
				{
					"name": "Sim",
					"value": "sim"
				},
				{
					"name": "Fleet",
					"value": "fleet"
				},
				{
					"name": "Network",
					"value": "network"
				},
				{
					"name": "Iso Country",
					"value": "isoCountry"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Group",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record"
					]
				}
			}
		},
		{
			"displayName": "Granularity",
			"name": "Granularity",
			"description": "Time-based grouping that UsageRecords should be aggregated by. Can be: `hour`, `day`, or `all`. Default is `all`. `all` returns one UsageRecord that describes the usage for the entire period.",
			"default": "hour",
			"type": "options",
			"options": [
				{
					"name": "Hour",
					"value": "hour"
				},
				{
					"name": "Day",
					"value": "day"
				},
				{
					"name": "All",
					"value": "all"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Granularity",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record"
					]
				}
			}
		},
		{
			"displayName": "Start Time",
			"name": "StartTime",
			"description": "Only include usage that occurred at or after this time, specified in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. Default is one month before the `end_time`.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StartTime",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record"
					]
				}
			}
		},
		{
			"displayName": "End Time",
			"name": "EndTime",
			"description": "Only include usage that occurred before this time (exclusive), specified in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. Default is the current time.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EndTime",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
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
						"Default"
					],
					"operation": [
						"List Usage Record"
					]
				}
			}
		},
];
