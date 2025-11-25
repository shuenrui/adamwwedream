# Boss Entrance (Web)

A tiny Node.js + Socket.IO web app where the boss hits a button and all connected listeners play a YouTube theme in sync.

## How it works

- **Admin page** (`/admin.html`): paste a YouTube URL, pick volume and start time, then hit **PLAY THEME**.
- **Listener page** (`/`): everyone opens this on their phone andtaps **Join** once to allow audio. When the admin triggers play, all listeners load and play that YouTube video.

YouTube playback is done via the official **YouTube IFrame Player API**. Realtime communication is via **Socket.IO**.

---

## Local development (optional)

```bash
npm install
npm start
```

Then open:

- Admin: http://localhost:3000/admin.html
- Listener: http://localhost:3000/

You can also join a specific room:

- http://localhost:3000/?room=office
- http://localhost:3000/?room=team-a

The admin can select the room in the UI.

> Note: Each listener must click **Join** one time to satisfy browser autoplay policies.

---

## Deploying to Render

1. Push this repo to GitHub.
2. Go to https://render.com and create an account.
3. Click **New → Web Service**.
4. Connect your GitHub and select this repository.
5. Render should auto-detect:
   - Build command: (leave empty, Render will run `npm install`)
   - Start command: `npm start`
6. Click **Deploy**.

After deployment you’ll get a URL like:

```text
https://your-app-name.onrender.com
```

Use:

- **Admin**: `https://your-app-name.onrender.com/admin.html`
- **Listener**: `https://your-app-name.onrender.com/`

---

## Notes / Limitations

- **Autoplay / user gesture**: Every listener must tap **Join** at least once (this arms the audio context so the page is allowed to play sound).
- **Sync**: Expect a small delay between devices (usually fine for fun / office use).
- **Security**: The admin page is open by default. For real use, add basic auth or IP restrictions.
