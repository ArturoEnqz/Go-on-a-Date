# On a Date 💕

Una invitación romántica e interactiva para pedirle a alguien especial que salga contigo.

## Características

- Diseño rosa pastel y blanco con estilo elegante de princesa real
- Botón "No" que huye del cursor
- Flujo paso a paso: invitación → emoción → fecha/hora → comida → confirmación
- Selector de fecha y hora personalizado (formato 12 horas)
- Totalmente responsivo para móvil y tablet

## Desarrollo local

```bash
npm install
npm run dev
```

Abre [http://localhost:5173/Go-on-a-Date/](http://localhost:5173/Go-on-a-Date/) en el navegador.

## Desplegar en GitHub Pages

1. Crea el repositorio en GitHub (o usa el existente `Go-on-a-Date`).

2. Sube el código y ejecuta:

```bash
npm run deploy
```

3. En GitHub → **Settings** → **Pages**, selecciona la rama `gh-pages` como fuente.

4. Tu sitio estará en: `https://arturoenqz.github.io/Go-on-a-Date/`

> Si cambias el nombre del repositorio, actualiza también `base` en `vite.config.ts` y `homepage` en `package.json`.

## Personalizar

- **Textos**: cada paso está en `src/components/steps/`
- **Colores**: variables CSS en `src/styles/global.css`

## Botón Confirmar — recibir la cita en tu WhatsApp

Al confirmar, se te envía automáticamente la fecha, hora y comida. **Sigue la guía:**

👉 **[CONFIGURACION-WHATSAPP.md](./CONFIGURACION-WHATSAPP.md)** (activar CallMeBot en 2 minutos)

Tu número ya está en `.env` (`+52 1 477 414 3785` — el formato que te dio CallMeBot).

> **GitHub Pages:** crea el `.env` con tu API key antes de `npm run deploy`.
