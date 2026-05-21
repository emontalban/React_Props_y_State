# Skeleton React starter Project

> Provided for the students of the [Bottega Code School](https://bottega.tech/)

### 🚀 Crear el proyecto
Instalar el generador
```bash
npm install devcamp-js-builder
```
Ejecutar el generador
```bash
js-generate
```
Aparecerá el siguiente menú:
```bash
? What project template would you like to generate?

> es6-starter
  react-bootstrap
  react-redux
  react-redux-router
  react-router
  react-skeleton
  react-typescript
```
Seleccionamos:
```bash
 react-skeleton
```
Entrar en la carpeta del proyecto:

```bash
cd nombre-del-proyecto
```

Instalar dependencias:

```bash
npm install
```
Compatibilidad de Node.js
En la version 
```bash
node -v
# v14.15
```
Es proyecto deberia funcionar y no dar problemas.

Pero si usas una versión superior, como Node 24, hay que hacer algunos cambios.

1. Instalar cross-env en el proyecto:
```bash
npm install cross-env@7.0.3 --save-dev
```
2. Cambiar el script start en `package.json`.
```json
"start": "cross-env NODE_OPTIONS=--openssl-legacy-provider webpack-dev-server --config webpack.config.js --watch"
```
Y con eso debería funcionar:
```bash
npm start
```