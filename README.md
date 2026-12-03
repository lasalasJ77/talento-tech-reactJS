# 🛒 TechStore

Aplicación web de comercio electrónico desarrollada con **React y Vite**, que permite visualizar productos, consultar sus detalles, administrar un carrito de compras y gestionar productos mediante un panel de administración.

El proyecto utiliza **Firebase Authentication** para la autenticación de administradores y **Cloud Firestore** como base de datos en tiempo real.

## 🚀 Tecnologías utilizadas

- **React:** desarrollo de interfaces mediante componentes.
- **Vite:** entorno de desarrollo y compilación.
- **JavaScript:** lógica de la aplicación.
- **React Router DOM:** navegación entre páginas.
- **Context API:** administración global del carrito y autenticación.
- **CSS3:** estilos y diseño responsive.
- **Firebase Authentication:** autenticación de administradores.
- **Cloud Firestore:** almacenamiento y sincronización de productos.
- **LocalStorage:** persistencia del carrito de compras.
- **Vercel:** despliegue de la aplicación.

## ✨ Funcionalidades

### 🛍️ Tienda

- Visualización del catálogo de productos.
- Consulta del detalle de cada producto.
- Navegación dinámica mediante React Router.
- Visualización de precios, descripciones, categorías e imágenes.
- Actualización de productos en tiempo real mediante Firestore.

### 🛒 Carrito de compras

- Agregar productos al carrito.
- Modificar cantidades.
- Validación de stock disponible.
- Eliminar productos individualmente.
- Calcular subtotales y total de compra.
- Persistencia del carrito mediante LocalStorage.
- Simulación de compra con mensaje de confirmación y vaciado del carrito.

### 🔐 Administración

- Inicio de sesión mediante Firebase Authentication.
- Acceso protegido al panel administrativo.
- Verificación de permisos de administrador mediante Firestore.
- Visualización de productos registrados.
- Alta de nuevos productos.
- Edición de productos existentes.
- Eliminación de productos.
- Actualización de información en Firestore.

### 🔑 ¿Cómo acceder al panel de administración?

El acceso al panel administrativo se realiza mediante una ruta directa, ya que no existe un enlace de navegación público en la tienda.

**URL de acceso:**

```text
/admin/login
```

Si la aplicación está publicada, se debe ingresar esa ruta después del dominio de Vercel:

```text
https://TU-DOMINIO.vercel.app/admin/login
```

**Credenciales de acceso:**

El administrador debe contar con un usuario previamente registrado en Firebase Authentication y autorizado en Firestore.

Para habilitar una cuenta:

1. Ingresar a Firebase Console.
2. Abrir Authentication y crear o registrar un usuario mediante Email/Password.
3. Copiar el UID del usuario creado.
4. Abrir Cloud Firestore.
5. Crear la colección `admins`, si todavía no existe.
6. Crear un documento cuyo ID sea exactamente el UID del usuario.
7. Guardar el documento.

Una vez autorizado, el usuario podrá iniciar sesión y acceder al panel administrativo.

**Importante:** no existe un formulario de registro público para administradores. El acceso está restringido a las cuentas previamente autorizadas.

### 🔑 Acceso al panel de administración

El proyecto cuenta con un panel administrativo protegido mediante Firebase Authentication.

Para facilitar la evaluación y las pruebas del proyecto, se dispone de una cuenta de demostración.

**URL del panel:**

https://talento-tech-react-js-phi.vercel.app/admin/login

**Credenciales de demostración:**

- Usuario: `admin@admin.com`
- Contraseña: `admin123`

**Funcionalidades disponibles:**

- Visualizar los productos registrados.
- Crear nuevos productos.
- Editar productos existentes.
- Eliminar productos.
- Cerrar sesión.

**Importante:** la cuenta es exclusivamente para fines educativos y de demostración. Los cambios realizados desde el panel afectan los datos de la base de datos del proyecto.

## 📁 Estructura del proyecto

```text
TechStore/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── admin/
│   │   ├── cart/
│   │   ├── common/
│   │   ├── layout/
│   │   └── products/
│   │
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   └── CartContext.jsx
│   │
│   ├── firebase/
│   │   └── config.js
│   │
│   ├── pages/
│   │
│   ├── css/
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── .env
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── vercel.json
```

## ⚙️ Instalación y ejecución

### 1. Clonar el repositorio

```bash
git clone URL_DEL_REPOSITORIO
```

### 2. Ingresar al proyecto

```bash
cd TechStore
```

### 3. Instalar dependencias

```bash
npm install
```

### 4. Configurar Firebase

Crear un archivo `.env` en la raíz del proyecto y completar las siguientes variables:

```env
VITE_FIREBASE_API_KEY=TU_API_KEY
VITE_FIREBASE_AUTH_DOMAIN=TU_AUTH_DOMAIN
VITE_FIREBASE_PROJECT_ID=TU_PROJECT_ID
VITE_FIREBASE_STORAGE_BUCKET=TU_STORAGE_BUCKET
VITE_FIREBASE_MESSAGING_SENDER_ID=TU_MESSAGING_SENDER_ID
VITE_FIREBASE_APP_ID=TU_APP_ID
```

Los valores se obtienen desde la configuración de la aplicación web en Firebase Console.

### 5. Ejecutar en desarrollo

```bash
npm run dev
```

La aplicación estará disponible normalmente en:

```text
http://localhost:5173
```

### 6. Generar compilación de producción

```bash
npm run build
```

Vite generará la carpeta `dist` con los archivos optimizados para producción.

## 🔥 Configuración de Firebase

Para utilizar todas las funcionalidades es necesario configurar un proyecto en Firebase.

Servicios utilizados:

- **Authentication:** habilitar el proveedor Email/Password.
- **Cloud Firestore:** crear la base de datos y la colección `productos`.
- **Administradores:** registrar los usuarios autorizados en la colección `admins`, utilizando como ID el UID correspondiente de Firebase Authentication.

### Reglas de seguridad de Firestore

Las reglas permiten la lectura pública de productos y restringen las operaciones de escritura a los administradores autenticados.

```javascript
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {

    function isAdmin() {
      return request.auth != null
        && exists(
          /databases/$(database)/documents/admins/$(request.auth.uid)
        );
    }

    match /productos/{productId} {
      allow read: if true;
      allow create, update, delete: if isAdmin();
    }

    match /admins/{adminId} {
      allow read: if request.auth != null
        && request.auth.uid == adminId;
      allow write: if false;
    }
  }
}
```

## 🌐 Despliegue

El proyecto está preparado para desplegarse en **Vercel**.

Configuración de compilación:

| Parámetro | Valor |
|---|---|
| Framework | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |

El archivo `vercel.json` contiene una regla de reescritura para permitir la navegación directa y la recarga de las rutas gestionadas por React Router.

También es necesario configurar las variables de entorno de Firebase en Vercel y autorizar el dominio publicado en Firebase Authentication.

## 🛒 Compra simulada

El proceso de compra es demostrativo: permite confirmar una operación, mostrar el importe total y vaciar el carrito.

No se integra una pasarela de pagos ni se genera una orden real de compra.

## 👨‍💻 Autor

Desarrollado como proyecto de aplicación práctica de tecnologías frontend, gestión de estado, navegación y servicios de backend mediante Firebase.