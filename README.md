# Plantilla de Proyecto React Redux

Esta plantilla de proyecto proporciona una base sólida para construir aplicaciones React con gestión de estado Redux, enrutamiento y componentes de interfaz de usuario de shadcn/ui.

## Stack 

- React
- Redux Toolkit
- React Router
- Componentes shadcn/ui
- Tailwind CSS
- Craco (Create React App Configuration Override)
- Google Analytics 4

## Uso de esta Plantilla en GitHub
Esta plantilla está diseñada para ser utilizada como un repositorio de plantilla en GitHub. Aquí te explicamos la mejor estrategia para incorporarla en tu flujo de trabajo:

- Al iniciar un nuevo proyecto, ve al repositorio de la plantilla en GitHub.
- Haz clic en el botón "Use this template".
- Esto crea un nuevo repositorio con la misma estructura de directorios y archivos que tu plantilla.

## Clonar y Personalizar

- Clona el repositorio recién creado en tu máquina local.
- Actualiza el nombre del proyecto, la descripción y otros metadatos en package.json.
- Reemplaza el ID de seguimiento de GA4 en src/index.js con el correcto para el nuevo proyecto.
- Actualiza el README.md con información específica del proyecto.

## Comenzando

1. Clona este repositorio
2. Instala las dependencias:
   ```
   npm install
   ```
3. Inicia el servidor de desarrollo:
   ```
   npm start
   ```

## Estructura del Proyecto

- `src/components`: Componentes React reutilizables
- `src/redux`: Store de Redux, slices y thunks
- `src/pages`: Componentes de páginas individuales
- `src/routes.js`: Definiciones de rutas
- `src/App.js`: Componente principal de la aplicación
- `src/index.js`: Punto de entrada de la aplicación

## Añadir Nuevas Páginas

1. Crea un nuevo componente en `src/pages`
2. Añade la nueva ruta a `src/routes.js`:
   ```javascript
   import NuevaPagina from './pages/NuevaPagina';

   export const routes = [
     // ...rutas existentes
     { path: '/nueva-pagina', name: 'Nueva Página', component: NuevaPagina },
   ];
   ```
3. La nueva página se añadirá automáticamente a la navegación en el componente `Navbar`

## Conectar a APIs

1. Crea un nuevo slice en `src/redux` (usa `dataSlice.js` como plantilla)
2. Define tus llamadas a la API usando `createAsyncThunk`
3. Actualiza los `extraReducers` del slice para manejar los estados de la llamada a la API
4. Importa y usa el nuevo slice en tus componentes:
   ```javascript
   import { useDispatch, useSelector } from 'react-redux';
   import { fetchNuevosDatos } from '../redux/nuevosDatosSlice';

   function MiComponente() {
     const dispatch = useDispatch();
     const { data, status, error } = useSelector(state => state.nuevosDatos);

     useEffect(() => {
       dispatch(fetchNuevosDatos());
     }, [dispatch]);

     // Renderiza tu componente usando los datos
   }
   ```

## Estilos

Esta plantilla usa Tailwind CSS para los estilos. Puedes personalizar el tema en `tailwind.config.js`.

## Compilación para Producción

Para crear una compilación de producción, ejecuta:

```
npm run build
```

Recordá configurar tu ID de Google Analytics 4:
   - Abre `src/index.js`
   - Reemplaza `'YOUR_GA_TRACKING_ID'` con tu ID de seguimiento GA4 real

## Notas Adicionales

- Esta plantilla usa componentes de shadcn/ui. Consulta la [documentación de shadcn/ui](https://ui.shadcn.com/) para ver los componentes disponibles y su uso.
- Google Analytics está configurado para rastrear vistas de página automáticamente. Para el seguimiento de eventos personalizados, usa `ReactGA.event()`.
- El componente `Layout` en `src/components/Layout.js` proporciona una estructura consistente para todas las páginas, incluyendo `Navbar` y `Footer`.
