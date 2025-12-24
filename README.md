# n8n-nodes-afip-argentina

![AFIP Argentina](https://img.shields.io/badge/AFIP-Argentina-75AADB)
![n8n](https://img.shields.io/badge/n8n-community--node-ff6d5a)
![License](https://img.shields.io/badge/license-MIT-blue)

Nodo n8n para integración con **AFIP Argentina** (Administración Federal de Ingresos Públicos).

## 🚀 Funcionalidades

### CUIT/CUIL (Clave Única de Identificación)
- ✅ **Validar CUIT/CUIL** - Verifica formato y dígito verificador
- ✅ **Formatear CUIT/CUIL** - Formato XX-XXXXXXXX-X
- ✅ **Limpiar** - Quitar guiones y espacios
- ✅ **Calcular dígito verificador** - Genera desde número base

### Indicadores Económicos (BCRA)
- 📊 **Valor UVA** - Unidad de Valor Adquisitivo
- 💵 **Dólar Oficial** - Cotización BCRA
- 💵 **Dólar Blue** - Cotización informal
- 💵 **Dólar MEP** - Dólar bolsa
- 🔄 **Convertir UVA ↔ Pesos**

### Emisión Factura Electrónica (requiere proveedor)
- 📄 **Factura A** - Entre responsables inscriptos
- 📄 **Factura B** - A consumidor final
- 📄 **Factura C** - Monotributistas
- 📄 **Nota de Crédito/Débito**

## 📦 Instalación

### En n8n (recomendado)
1. Ve a **Settings** → **Community Nodes**
2. Clic en **Install**
3. Escribe: `n8n-nodes-afip-argentina`
4. Clic en **Install**

### Via npm
```bash
npm install n8n-nodes-afip-argentina
```

## ⚙️ Configuración

### Sin credenciales (funciones locales)
Las siguientes funciones NO requieren credenciales:
- Validar/formatear CUIT/CUIL
- Cotizaciones dólar (API pública)
- Valor UVA
- Conversiones

### Con credenciales (emisión facturas)
Para emitir facturas electrónicas necesitas:
- **Afip SDK** - https://afipsdk.com (tiene plan gratuito)
- **Facturante** - https://facturante.com

## 📋 Ejemplos de Uso

### Validar CUIT
```
Recurso: CUIT/CUIL
Operación: Validar
CUIT: 20-12345678-9
```

### Obtener cotización dólar
```
Recurso: Indicadores
Operación: Dólar Oficial
```

### Convertir UVA a Pesos
```
Recurso: Indicadores
Operación: UVA a Pesos
Monto UVA: 1000
```

## 📊 Tipos de Comprobante

| Código | Tipo | Descripción |
|--------|------|-------------|
| 1 | Factura A | Entre responsables inscriptos |
| 6 | Factura B | A consumidor final |
| 11 | Factura C | Monotributistas |
| 3 | Nota Crédito A | Anula Factura A |
| 8 | Nota Crédito B | Anula Factura B |

## 🔗 APIs Utilizadas

- **BCRA** - Cotizaciones oficiales
- **DolarApi** - Cotización blue y MEP (pública)
- **Afip SDK / Facturante** - Emisión facturas (requiere cuenta)

## 🤝 Contribuir

Las contribuciones son bienvenidas. Por favor abre un issue o pull request.

## 📄 Licencia

MIT © Manuel Reyes Bravo
