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
Ponemos nombre al proyecto.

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

Pero si usas una versión superior, hay que hacer algunos cambios.

En mi caso tento la version Node 24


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


## Class properties en Babel

Si se quieren usar funciones de clase con flecha dentro de componentes React:

```js
clearEntries = () => {
  this.setState({ journalData: [], isOpen: false });
};
```

Babel 6 necesita tener activado el plugin `transform-class-properties`.

En `webpack.config.js`, cambiar:

```js
query: {
  presets: ["react", "env"],
},
```

por:

```js
query: {
  presets: ["react", "env"],
  plugins: ["transform-class-properties"],
},
```

Este proyecto ya incluye `babel-plugin-transform-class-properties` en `devDependencies`.

Alternativa antigua: algunos apuntes del template recomiendan instalar `babel-preset-stage-1` y usar:

```js
presets: ["react", "env", "stage-1"],
```

con:

```powershell
npm install --save-dev babel-preset-stage-1
```

Para este caso es preferible usar solo `transform-class-properties`, porque activa justo la sintaxis necesaria sin anadir presets experimentales mas amplios.