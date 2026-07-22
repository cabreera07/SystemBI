# Google OAuth setup para reservas y Google Workspace

Este proyecto ya incluye un módulo de reservas listo para integrar con Google Calendar. Si no tienes credenciales, sigue estos pasos antes de conectar la API.

## 1. Crear proyecto en Google Cloud Console
1. Abre https://console.cloud.google.com/.
2. Crea un nuevo proyecto o selecciona uno existente.
3. Habilita las APIs necesarias:
   - Google Calendar API
   - Google Drive API (si luego quieres listar archivos)
   - Gmail API (si luego quieres enviar correos)

## 2. Crear credenciales OAuth 2.0
1. Ve a APIs y servicios > Credenciales.
2. Crea una credencial de tipo "ID de cliente de OAuth 2.0".
3. Elige "Aplicación web".
4. Añade estos redirect URIs:
   - http://localhost:3000/oauth2callback
   - https://tu-dominio.github.io/oauth2callback
5. Guarda el client_id y client_secret.

## 3. Configurar scopes recomendados
- Calendar: https://www.googleapis.com/auth/calendar.events
- Drive: https://www.googleapis.com/auth/drive.readonly
- Gmail send: https://www.googleapis.com/auth/gmail.send

## 4. Dónde colocar las credenciales
En un entorno de desarrollo, el valor recomendado es usar un backend o un archivo de entorno. Por ejemplo:

```env
GOOGLE_CLIENT_ID=tu-client-id
GOOGLE_CLIENT_SECRET=tu-client-secret
GOOGLE_REDIRECT_URI=http://localhost:3000/oauth2callback
```

En este proyecto estático, el flujo recomendado es:
- usar un servidor intermedio para manejar OAuth2,
- no guardar secrets en localStorage ni en el frontend.

## 5. Flujo sugerido para el módulo de reservas
1. El usuario completa el formulario.
2. El frontend verifica conflictos locales.
3. Si OAuth2 está configurado, el backend crea un evento en Google Calendar.
4. Si falla la API, muestra un mensaje claro y deja la reserva guardada localmente.

## 6. Mensajes de error recomendados
- "Conflicto de reserva: ese horario ya está ocupado. Elige otra fecha u hora."
- "No se pudo autenticar con Google. Revisa el client_id, el secret y los redirect URIs."
- "Se excedió la cuota de la API. Se recomienda usar un fallback por SMTP o reintentar más tarde."
- "No tienes permisos para acceder a la carpeta compartida de Drive."

## 7. Recomendación de seguridad
- No guardes tokens en localStorage sin cifrado.
- Usa cookies seguras o almacenamiento en servidor.
- Refresca tokens en backend y nunca expongas client_secret en el navegador.
