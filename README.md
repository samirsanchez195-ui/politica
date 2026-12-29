# War Room Oporapa 2027

Observatorio público de información territorial y electoral histórica de Oporapa, Huila.

## Desarrollo
- Next.js 14
- React 18
- TypeScript
- Lucide React

```bash
npm install
npm run dev
```

## Publicación en Vercel
1. Importar este repositorio desde https://vercel.com/new.
2. Seleccionar Next.js como framework (detección automática).
3. Mantener el directorio raíz `./`.
4. Desplegar.

## Criterios de datos
- Los resultados electorales son históricos y descriptivos.
- La distribución por puesto representa sufragantes reportados, no preferencias de electores.
- El consolidado municipal 2023 reporta 6.715 sufragantes; la suma publicada por puestos es 6.714. Pendiente conciliar con formularios oficiales.
- La matriz DOFA es documental y preliminar. No constituye una calificación de una persona.
- La calculadora simula participación y abstención agregadas; no predice resultados de candidaturas.

## Fuentes por incorporar y enlazar
- Registraduría Nacional: resultados y formularios E-14, E-24 y E-26.
- Plan de Desarrollo Municipal de Oporapa 2024–2027.
- SECOP I y II: expedientes contractuales verificables.
- Programa de gobierno 2023 de cada candidatura cuando sea pertinente.

## Próximas etapas
1. Cargar archivos oficiales mesa a mesa (CSV).
2. Vincular documentos y fuentes en cada afirmación del perfil.
3. Integrar mapa geográfico con cartografía oficial.
4. Añadir exportación de informes PDF y XLSX.
