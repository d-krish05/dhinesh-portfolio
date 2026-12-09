# Spline 3D avatar setup

The About section shows a stylised vector developer (the *fallback*) until you provide a published Spline scene.
No scene URL is bundled with this project: you need to create or license one.

## 1. Get a scene
- Design a stylised human developer sitting behind a laptop in Spline, or use a scene whose licence allows reuse
  (check the licence of any Spline Community scene before using it).
- Suggested scene setup: a looping idle animation (breathing), a blink, and a Look At / follow-cursor behaviour on the head.
- The stage is portrait (4:5). Frame the camera to match. Where the export options allow it, use a transparent
  background so the section colour shows through in both themes.

## 2. Copy the published scene URL
In the Spline editor open the **Export** panel, choose the code/viewer export (React) and copy the scene URL.
It looks like `https://prod.spline.design/<id>/scene.splinecode`.
(Spline's menu labels change between versions; the part that matters is a URL ending in `.splinecode`.)

## 3. Insert it
1. Copy `.env.example` to `.env`.
2. Set `VITE_SPLINE_SCENE_URL=<your scene URL>`.
3. Restart `npm run dev` (Vite only reads `.env` at startup).
4. For Vercel or Netlify, add the same variable in the dashboard's environment settings and redeploy,
   because the value is read at build time.

## 4. What the site does with it
| Situation | Behaviour |
|---|---|
| No URL set | Vector fallback shown. The Spline code is never downloaded. |
| URL set | Spline is downloaded only once the stage is near the viewport. The fallback stays visible until the scene reports it has loaded, then fades out. |
| Visitor prefers reduced motion, or has Save-Data on | Fallback shown with a "Load interactive 3D avatar" button. Nothing is downloaded until they click it. |
| URL wrong, unpublished or unreachable | Fallback stays. The browser console shows an error (for example `Failed to fetch`) so you can spot the problem. |

## 5. Text and labels
Alt text for screen readers lives in `src/data/profile.js` under `avatar` (`alt` for the 3D scene, `fallbackAlt` for the illustration).

## 6. Performance note
The Spline runtime is several megabytes and is split into separate lazy chunks. Keep the scene itself small
(simple materials, compressed textures) so it loads quickly on mobile.
