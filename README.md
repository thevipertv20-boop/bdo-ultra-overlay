# Stream Overlay (1080 × 1920, WebGL2)

Statisches Overlay für TikTok LIVE Studio und OBS. Kein Server, keine Cookies, kein Tracking durch die Seite. Einstellungen kommen nur aus der URL:

`https://ADRESSE/?name=DeinName&quality=high`

| Parameter | Werte |
|---|---|
| `name` | Streamername, max. 32 Zeichen; ohne Angabe erscheint das Originallogo. `&` als `%26`, `#` als `%23`, `+` als `%2B` schreiben |
| `quality` | `low` (30 FPS), `high` (60 FPS, Standard), `ultra` (60 FPS) |
| `profile` | `standard`, `performance`, `cinematic`, `dezent`, `showtime` |
| `font` | `Palatino Linotype` (Standard), `Georgia`, `Times New Roman`, `Constantia`, `Cambria`, `Book Antiqua`, `Impact` |
| `upper=0` | Schreibweise des Namens beibehalten (sonst Großbuchstaben) |
| `fx` | Effekte einstellen: `effekt:stärke:tempo`, mit Komma getrennt, z. B. `fx=ships:1:0.35,clouds:0.9:1.5` (Stärke 0–2, Tempo 0.1–3) |
| `off` | Effekte abschalten, z. B. `off=dragonFire,katanaLightning` |
| `adaptive=1` | Qualität bei FPS-Einbrüchen automatisch senken |
| `rest=1` / `hud=1` / `test=1` | Standbild / Messwerte einblenden / alle Animationen vorführen |

In LIVE Studio: Quelle hinzufügen → Link, Breite 1080, Höhe 1920. Das Overlay über die Spielaufnahme legen; die Spielfläche ist transparent.

## Hinweis

This is unofficial content which contains copyrighted materials and IP from Pearl Abyss, and is not official/endorsed content.
