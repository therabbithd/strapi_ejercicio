# 📸 Guía de Configuración de Cloudinary

Esta guía te ayudará a configurar Cloudinary para almacenar las imágenes de tu proyecto Strapi.

## Paso 1: Crear cuenta en Cloudinary

1. Ve a [https://cloudinary.com](https://cloudinary.com)
2. Haz clic en **"Sign Up for Free"** (Regístrate gratis)
3. Completa el formulario con tu email y contraseña
4. Verifica tu email si es necesario
5. Una vez dentro del dashboard, verás tu información de cuenta

## Paso 2: Obtener las credenciales

En el dashboard de Cloudinary, encontrarás tus credenciales en la parte superior:

1. **Cloud Name** (Nombre de la nube): Se muestra en el dashboard principal
2. **API Key**: Visible en el dashboard
3. **API Secret**: Haz clic en "Reveal" para mostrarlo (¡guárdalo bien, solo se muestra una vez!)

**Ejemplo de cómo se ven:**
```
Cloud Name: mi-proyecto-123
API Key: 123456789012345
API Secret: abcdefghijklmnopqrstuvwxyz123456
```

## Paso 3: Configurar variables de entorno localmente

1. Crea un archivo `.env` en la raíz del proyecto (si no existe)
2. Agrega las siguientes variables con tus credenciales de Cloudinary:

```env
# Cloudinary Configuration
CLOUDINARY_NAME=tu-cloud-name-aqui
CLOUDINARY_KEY=tu-api-key-aqui
CLOUDINARY_SECRET=tu-api-secret-aqui
```

**⚠️ Importante:** 
- El archivo `.env` NO debe subirse a Git (ya está en `.gitignore`)
- Nunca compartas tu `API Secret` públicamente

## Paso 4: Verificar la configuración local

1. Asegúrate de tener el paquete instalado:
   ```bash
   npm install @strapi/provider-upload-cloudinary
   ```

2. Inicia Strapi en modo desarrollo:
   ```bash
   npm run develop
   ```

3. Accede al panel de administración: `http://localhost:1337/admin`

4. Ve a **Media Library** (Biblioteca de medios)

5. Intenta subir una imagen:
   - Haz clic en "Add new assets" (Agregar nuevos archivos)
   - Selecciona una imagen
   - Una vez subida, verifica que la URL de la imagen comience con `https://res.cloudinary.com/...`

6. Si la URL es de Cloudinary, ¡la configuración está funcionando! ✅

## Paso 5: Configurar en Render (para producción)

Cuando despliegues en Render, necesitas agregar las mismas variables de entorno:

1. En el dashboard de Render, ve a tu servicio web
2. Ve a la sección **Environment** (Variables de entorno)
3. Agrega estas tres variables:

| Variable | Valor |
|----------|-------|
| `CLOUDINARY_NAME` | Tu Cloud Name de Cloudinary |
| `CLOUDINARY_KEY` | Tu API Key de Cloudinary |
| `CLOUDINARY_SECRET` | Tu API Secret de Cloudinary |

4. Guarda los cambios
5. Render redeployará automáticamente tu servicio

## Paso 6: Verificar en producción

1. Una vez desplegado, accede a tu Strapi en producción: `https://tu-servicio.onrender.com/admin`
2. Inicia sesión con tu cuenta de administrador
3. Ve a **Media Library**
4. Sube una imagen de prueba
5. Verifica que la URL de la imagen sea de Cloudinary (`res.cloudinary.com`)

## Solución de problemas

### ❌ Error: "Provider not found"
- **Solución:** Ejecuta `npm install @strapi/provider-upload-cloudinary` y reinicia Strapi

### ❌ Las imágenes no se suben
- **Solución:** Verifica que las variables de entorno estén correctamente escritas (sin espacios, sin comillas)
- Revisa que el `API Secret` sea el correcto (es sensible a mayúsculas/minúsculas)

### ❌ Error 401 en Cloudinary
- **Solución:** Verifica que tu `API Key` y `API Secret` sean correctos
- Asegúrate de que tu cuenta de Cloudinary esté activa

### ❌ Las imágenes se suben pero no se muestran
- **Solución:** Verifica la configuración de CORS en Cloudinary (Settings → Security)
- Revisa que `config/middlewares.ts` incluya `res.cloudinary.com` en las directivas CSP

## Recursos adicionales

- [Documentación oficial de Cloudinary](https://cloudinary.com/documentation)
- [Plugin de Cloudinary para Strapi](https://github.com/strapi/strapi/tree/main/packages/providers/upload-cloudinary)
- [Dashboard de Cloudinary](https://console.cloudinary.com)

---

**Nota:** El plan gratuito de Cloudinary incluye 25 GB de almacenamiento y 25 GB de ancho de banda al mes, suficiente para proyectos pequeños y medianos.




