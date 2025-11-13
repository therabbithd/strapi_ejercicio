# 🔑 Cómo obtener el Token de API en Strapi

Esta guía te muestra paso a paso cómo generar un token de API para usar en tus peticiones.

## 📍 Pasos para obtener el token

### 1. Inicia Strapi

Asegúrate de que Strapi esté corriendo:

```bash
npm run develop
```

### 2. Accede al panel de administración

Abre tu navegador y ve a:

```
http://localhost:1337/admin
```

Inicia sesión con tu cuenta de administrador.

### 3. Ve a la sección de Settings

En el menú lateral izquierdo, haz clic en **Settings** (⚙️).

### 4. Accede a API Tokens

Dentro de Settings, busca y haz clic en **API Tokens** (en la sección "Users & Permissions Plugin").

### 5. Crea un nuevo token

1. Haz clic en el botón **Create new API Token** (arriba a la derecha)
2. Completa el formulario:

   - **Token name**: Ponle un nombre descriptivo (ej: "Bruno API Token" o "Desarrollo Local")
   
   - **Token type**: Selecciona el tipo de acceso:
     - **Full access**: Acceso completo a todos los endpoints (recomendado para desarrollo)
     - **Read-only**: Solo lectura (GET)
     - **Custom**: Personaliza los permisos según tus necesidades
   
   - **Token duration**: 
     - **Unlimited**: Sin expiración (útil para desarrollo)
     - **7 days**, **30 days**, etc.: El token expirará después de ese tiempo
     - **Custom**: Define una fecha específica

3. Haz clic en **Save**

### 6. Copia el token

⚠️ **IMPORTANTE**: Strapi te mostrará el token **solo una vez**. 

Después de crearlo, verás algo como:
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiaWF0IjoxNj...
```

**Copia este token inmediatamente** y guárdalo en un lugar seguro. No podrás verlo de nuevo después de cerrar esta ventana.

---

## 🔧 Usar el token en Bruno

Una vez que tengas el token:

1. Abre **Bruno**
2. Ve a la sección de **Environments**
3. Edita el archivo `render.bru` o crea uno nuevo para desarrollo local:

```bru
meta {
  name: Local Development
  type: environment
}

vars {
  base_url: http://localhost:1337
  api_token: PEGA_AQUI_TU_TOKEN
}
```

4. Guarda el entorno
5. Selecciona este entorno en Bruno
6. Ahora puedes ejecutar las peticiones GET y el token se usará automáticamente

---

## 🧪 Probar que el token funciona

Puedes probar el token con curl:

```bash
curl -H "Authorization: Bearer TU_TOKEN_AQUI" http://localhost:1337/api/categories
```

Si funciona, deberías recibir un JSON con tus categorías. Si no funciona, verifica:
- ✅ El token está copiado correctamente (sin espacios)
- ✅ Strapi está corriendo
- ✅ El token no ha expirado
- ✅ Los permisos del token incluyen acceso a los endpoints que necesitas

---

## 🔄 Si pierdes el token

Si perdiste el token o necesitas revocarlo:

1. Ve a **Settings → API Tokens**
2. Encuentra el token en la lista
3. Puedes:
   - **Regenerar**: Crea un nuevo token (el anterior dejará de funcionar)
   - **Eliminar**: Borra el token completamente

---

## 💡 Consejos de seguridad

- 🔒 **Nunca subas el token a Git**: Añade `api_token` a tu `.gitignore` si lo guardas en archivos
- 🔄 **Usa tokens diferentes** para desarrollo y producción
- ⏰ **Usa tokens con expiración** en producción
- 👤 **Usa permisos mínimos necesarios** (Read-only si solo necesitas GET)

---

## 📝 Ejemplo completo

1. **Strapi corriendo**: `npm run develop` ✅
2. **Admin abierto**: `http://localhost:1337/admin` ✅
3. **Token creado**: "Mi Token de Desarrollo" con Full access ✅
4. **Token copiado**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...` ✅
5. **Token en Bruno**: Configurado en el entorno ✅
6. **Probando**: Ejecuta `Get Categories` en Bruno ✅

¡Listo! Ya puedes hacer peticiones GET a tu API. 🚀


