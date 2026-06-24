# Activar WhatsApp automático (2 minutos)

Para que al presionar **Confirmar** te llegue el mensaje a tu WhatsApp **sin que ella haga nada más**, usa [CallMeBot](https://www.callmebot.com/blog/free-api-whatsapp-messages/) (gratis, uso personal).

## Pasos

1. Agrega a tus contactos el número del bot: **+34 694 23 67 31** (nómbralo "CallMeBot").

2. En WhatsApp, envíale este mensaje exacto:
   ```
   I allow callmebot to send me messages
   ```

3. En unos segundos recibirás una respuesta con tu **APIKEY** (un número como `1234567`).

4. Abre el archivo `.env` y pega tu key (el teléfono debe ser el mismo que te confirmó el bot, con el `1` después del `52`):
   ```env
   VITE_CALLMEBOT_PHONE=+5214774143785
   VITE_CALLMEBOT_API_KEY=1234567
   ```

5. Vuelve a compilar y desplegar:
   ```bash
   npm run build
   npm run deploy
   ```

¡Listo! Cuando ella confirme la cita, te llegará un WhatsApp con la fecha, hora y comida.
