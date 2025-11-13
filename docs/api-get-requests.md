# 📡 Cómo hacer peticiones GET a la API

Esta guía te muestra diferentes formas de consultar tu API Strapi usando peticiones GET.

## 🚀 Endpoints disponibles

Tu API Strapi tiene los siguientes endpoints:

- **Categorías**: `GET /api/categories`
- **Productos**: `GET /api/products`
- **Productos con categoría**: `GET /api/products?populate[category]=*`

## 🌐 URL base

- **Desarrollo local**: `http://localhost:1337`
- **Producción**: `https://tu-servicio.onrender.com` (o tu URL de producción)

---

## 1️⃣ Desde el navegador (solo endpoints públicos)

Si el endpoint no requiere autenticación, puedes abrirlo directamente:

```
http://localhost:1337/api/categories
http://localhost:1337/api/products
```

**Nota**: Si ves un error 403, significa que el endpoint está protegido y necesitas un token.

---

## 2️⃣ Con Bruno (recomendado)

Ya tienes las peticiones configuradas en Bruno:

### Pasos:

1. **Abre Bruno** y carga la colección `strapi-api`
2. **Configura el entorno** (`render.bru` o crea uno local):
   ```
   base_url: http://localhost:1337
   api_token: tu-token-aqui
   ```
3. **Ejecuta las peticiones**:
   - `Get Categories` - Obtiene todas las categorías
   - `Get Products (with Category)` - Obtiene productos con sus categorías

### Obtener un token de API:

1. Ve a `http://localhost:1337/admin`
2. **Settings → API Tokens → Create new API Token**
3. Configura:
   - **Name**: `Bruno API Token`
   - **Token type**: `Full access` (o personaliza los permisos)
   - **Token duration**: `Unlimited` (o el tiempo que necesites)
4. Copia el token generado y úsalo en Bruno

---

## 3️⃣ Con curl (terminal)

### Obtener categorías (sin autenticación):
```bash
curl http://localhost:1337/api/categories
```

### Obtener categorías (con autenticación):
```bash
curl -H "Authorization: Bearer TU_TOKEN_AQUI" http://localhost:1337/api/categories
```

### Obtener productos con categoría:
```bash
curl -H "Authorization: Bearer TU_TOKEN_AQUI" "http://localhost:1337/api/products?populate[category]=*"
```

---

## 4️⃣ Con JavaScript (fetch)

### Ejemplo básico:
```javascript
// Obtener categorías
fetch('http://localhost:1337/api/categories', {
  headers: {
    'Authorization': 'Bearer TU_TOKEN_AQUI'
  }
})
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error('Error:', error));
```

### Ejemplo con async/await:
```javascript
async function getProducts() {
  try {
    const response = await fetch('http://localhost:1337/api/products?populate[category]=*', {
      headers: {
        'Authorization': 'Bearer TU_TOKEN_AQUI'
      }
    });
    const data = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    console.error('Error:', error);
  }
}

getProducts();
```

---

## 5️⃣ Con Postman o Insomnia

1. **Método**: `GET`
2. **URL**: `http://localhost:1337/api/categories`
3. **Headers**:
   - `Authorization`: `Bearer TU_TOKEN_AQUI`

---

## 📋 Parámetros útiles de Strapi

### Populate (incluir relaciones):
```
?populate[category]=*
?populate=*
```

### Filtros:
```
?filters[title][$eq]=Producto 1
?filters[price][$gte]=10
```

### Ordenar:
```
?sort=title:asc
?sort=price:desc
```

### Paginación:
```
?pagination[page]=1
?pagination[pageSize]=10
```

### Combinar varios:
```
?populate[category]=*&sort=price:desc&pagination[page]=1&pagination[pageSize]=5
```

---

## 🔒 Configurar permisos públicos (opcional)

Si quieres que algunos endpoints sean públicos sin token:

1. Ve a `http://localhost:1337/admin`
2. **Settings → Users & Permissions Plugin → Roles → Public**
3. Marca los permisos que quieres hacer públicos:
   - `Category` → `find` y `findOne`
   - `Product` → `find` y `findOne`
4. Guarda los cambios

**⚠️ Nota**: Solo haz esto si realmente necesitas acceso público. Por seguridad, es mejor usar tokens.

---

## ✅ Verificar que funciona

1. **Inicia Strapi**: `npm run develop`
2. **Abre Bruno** y ejecuta `Get Categories`
3. Deberías ver una respuesta JSON con tus categorías

Si recibes un error, verifica:
- ✅ Strapi está corriendo
- ✅ El puerto es correcto (1337 por defecto)
- ✅ Tienes datos en la base de datos
- ✅ El token es válido (si requiere autenticación)
- ✅ Los permisos están configurados correctamente

