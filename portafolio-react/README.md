# Portafolio de Brenda Cavazos (React + Vite)

Portafolio de diseño UI/UX y desarrollo frontend con 4 proyectos: Cabañas Flores de la Luna,
Amway Plan de Incentivos, Amway Glister y Amway Naturalmente Irresistibles.

## Cómo correrlo

Necesitas Node.js 18 o superior.

```bash
npm install
npm run dev       # servidor local en http://localhost:5173
npm run build     # genera la carpeta dist/ para publicar
npm run preview   # prueba local de la versión final
```

## Dónde editar

| Qué quieres cambiar | Archivo |
| --- | --- |
| Nombre, textos del inicio, habilidades, certificaciones, contacto | `src/data/profile.js` |
| Proyectos: títulos, descripciones, enlaces, viñetas e imágenes | `src/data/projects.js` |
| Colores, tipografías y espaciados | `src/styles.css` (variables en `:root`) |
| Imágenes | `src/assets/<proyecto>/` |

Cada proyecto en `projects.js` tiene tres tipos de imagen:

- `boards`: tableros y prototipado de Figma. Con dos imágenes se muestran en dos columnas del mismo tamaño.
- `pages`: pantallas largas con scroll dentro de su marco (las usa Flores de la Luna).
- `shots`: miniaturas que se amplían al tocarlas.

Para agregar un proyecto, copia un bloque de `projects.js`, importa sus imágenes arriba del archivo
y cambia `theme` a `lime`, `lilac`, `sky` o `pink`.

## Mejoras pendientes

- Las imágenes de los tableros de Figma son pequeñas y sus textos finos se ven borrosos.
  Expórtalas en PNG a 2x o 3x y reemplaza los archivos de `src/assets/` con el mismo nombre.
- Agrega el prototipado de Flores de la Luna como otro elemento de `boards`.
- Revisa que las descripciones reflejen lo que hiciste tú en cada proyecto.

## Publicarlo

`npm run build` crea `dist/`, que se puede subir a Firebase Hosting, Netlify o Vercel.
Con Firebase: `firebase init hosting` (carpeta pública `dist`, aplicación de una sola página: sí)
y luego `firebase deploy`.
