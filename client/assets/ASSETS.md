# Grafiki dentalpassion

Oryginały leżą w `client/assets/`. Kopie publiczne (te same URL-e co na produkcji) są w `client/public/assets/`, żeby `og:image` i favicon zostały pod `/assets/images/…`.

| Plik | Użycie |
| --- | --- |
| `logo.png` | Navbar, hero, stopka |
| `images/hero.jpg` | Tło hero na stronie głównej |
| `images/feathers.png` | Akcenty i eyebrow |
| `images/marcin-portrait.jpg` | O nas, zakres, karta zespołu |
| `images/ania.jpg` | Karta i profil mgr Anny Karwackiej (higienistka) |
| `images/wiktor-poczobutt.jpg` | Karta i profil Wiktora Poczobutta-Odlanickiego |
| `images/stella-stepniewska.png` | Karta i profil Stelli Stępniewskiej |
| `images/agnieszka_fundowska.jpg` | Karta i profil Agnieszki Fundakowskiej |
| `images/team-placeholder-m.svg` / `team-placeholder-f.svg` | Placeholdery zespołu |
| `images/fb.png` / `znanylekarz.png` | Ikony social |
| `images/clinic.jpg` | Tło pasa CTA (`pages.css`) |
| `images/og-image.png` | Open Graph 1200×630 — **nie zmieniaj publicznego URL** `/assets/images/og-image.png` |
| `images/favicon.png` / `favicon-32.png` | Ikony |
| `events/first/*.jpg` | Wpis Seeking Occlusion |
| `events/summer/reel-thumb.jpg` | Wpis wakacyjny / rolka |
| `events/postural/1.png`–`3.png` | Wpis SOSPP / moduł II (plakat, wykład, grupa) |
| `events/occlusion-posture/*.jpg` | Wpis „From Occlusion to Posture”, 22 listopada 2026 (płaszczyzny czaszki, certyfikat, błona bębenkowa, czaszka płodu) |
| `events/philips-zoom/*.jpg` | Wpis Akademii Philips Zoom!, 21 listopada 2026 (pokaz, roll-up, sala, plakat, portret) |
| `events/infodent/webinar.png` | Wpis o webinarze Infodent, 4 listopada 2026 (studio infoDENT24, wykład o iTero Lumina) |

Import w kodzie: `?url` (logo bez konwersji). Zdjęcia treści można też importować `?as=picture` (vite-imagetools).
