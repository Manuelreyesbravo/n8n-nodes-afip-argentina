"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AfipArgentinaApi = void 0;
class AfipArgentinaApi {
    constructor() {
        this.name = 'afipArgentinaApi';
        this.displayName = 'AFIP Argentina / Facturación Electrónica';
        this.documentationUrl = 'https://afipsdk.com/docs';
        this.properties = [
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
        this.test = {
            request: {
                baseURL: 'https://dolarapi.com',
                url: '/v1/dolares/oficial',
                method: 'GET',
            },
        };
    }
}
exports.AfipArgentinaApi = AfipArgentinaApi;
