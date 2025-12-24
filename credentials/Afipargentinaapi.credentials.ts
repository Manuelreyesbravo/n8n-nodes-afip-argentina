import {
	ICredentialType,
	INodeProperties,
	ICredentialTestRequest,
} from 'n8n-workflow';

export class AfipArgentinaApi implements ICredentialType {
	name = 'afipArgentinaApi';
	displayName = 'AFIP Argentina / Facturación Electrónica';
	documentationUrl = 'https://afipsdk.com/docs';
	properties: INodeProperties[] = [
		{
			displayName: 'Proveedor de Facturación',
			name: 'provider',
			type: 'options',
			options: [
				{ name: 'Afip SDK', value: 'afipsdk' },
				{ name: 'Facturante', value: 'facturante' },
				{ name: 'Solo Funciones Locales (sin emisión)', value: 'none' },
			],
			default: 'none',
		},
		{
			displayName: 'API Key Afip SDK',
			name: 'afipsdkApiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			displayOptions: { show: { provider: ['afipsdk'] } },
		},
		{
			displayName: 'Ambiente Afip SDK',
			name: 'afipsdkEnvironment',
			type: 'options',
			options: [
				{ name: 'Testing (Homologación)', value: 'testing' },
				{ name: 'Producción', value: 'production' },
			],
			default: 'testing',
			displayOptions: { show: { provider: ['afipsdk'] } },
		},
		{
			displayName: 'API Key Facturante',
			name: 'facturanteApiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			displayOptions: { show: { provider: ['facturante'] } },
		},
		{
			displayName: 'CUIT Emisor',
			name: 'cuitEmisor',
			type: 'string',
			default: '',
			placeholder: '20-12345678-9',
			displayOptions: { hide: { provider: ['none'] } },
		},
	];

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://dolarapi.com',
			url: '/v1/dolares/oficial',
			method: 'GET',
		},
	};
}