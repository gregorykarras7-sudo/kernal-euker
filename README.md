# Kernal Euker


**v1.2.6:** 🏆 **Save to leaderboard?** — after a win the game now asks; tap Yes, confirm your username (prefilled if you saved one before), and the win is published to the community leaderboard. Tap No and that win is not published. Already opted in? It still asks, with your username prefilled.
**v1.2.5:** 📧 Support & Suggest forms also send a backup copy to the PopMash backup folder.
**v1.2.4:** 🔊 **Narrator learns How to Play + Rules** — tapping Narrate on the welcome now speaks How to Play, Rules and Good to Know in full (not just the slide on screen); flipping slides no longer stops it, a stuck/silent utterance is skipped after ~8s so narration keeps going, and poor network voices fall back to the device default voice.

**v1.2.3:** 🩹 **Freeze fix** — the 🔊 Sound toggle repainted its label on every page change, which retriggered itself forever and could freeze the game blank on open. It now only touches the page when the label actually changes.

**v1.2.2:** 🔊 Sound On/Off master toggle on the home screen — controls music + sound effects together, remembered, gentler volume. Narrate fixed for Android phones: tap 🔊 Narrate in How to Play / Rules to hear them read aloud (works even if Sound is OFF).
**v1.2.0:** ❤️ Donate button at the bottom — popmashgames@gmail.com, with a thank-you message: it helps keep these games free and supports local families in the developer's area.
**v1.1.9:** 💬 Support & Feedback + 💡 Suggest a Game popups fixed — real buttons (not mail links), direct tap handling, centred form that always shows; Send auto-emails popmashgames@gmail.com with thank-you.
**v1.1.7:** 💬 Support & Feedback + 💡 Suggest a Game popups with fill-out fields; Send automatically emails popmashgames@gmail.com and shows a thank-you message (email/copy fallback if auto-send fails).

Free Ontario euchre for phones — partners, bowers and loners, first to 10.
Part of the PopMash family of games.

Hosting: GitHub repo `gregorykarras7-sudo/kernal-euker` + Cloudflare Pages project `kernaleuker` (branch `main`, no build command, output `/`).

**Play:** https://kernaleuker.pages.dev/

## Modes
- **Play vs Computer** — you + a computer partner vs two computer opponents.
- **Play a Friend** — create a room, share the invite link/code; 1–4 humans,
  computer fills empty seats, late joiners take over a computer seat.

## Rules implemented
24-card deck (9–A), 5 cards each, up-card bidding round 1 (order up / pass,
dealer picks up and discards) and round 2 (call a suit, turned-down suit
excluded), stick-the-dealer setting (default ON), right/left bowers (left
bower counts as trump), follow suit, going alone, scoring 1 / 2 (march) /
2 to defenders (euchred) / 4 (lone march), first team to 10, rematch.

## Tech
Single-file `index.html`, no build step, no sign-up. Online rooms use
host-authoritative multi-relay MQTT (same pattern as Crib Clash); each
player only ever receives their own hand. PWA: installable, auto-updating,
refresh mid-game keeps you in the game.

🚪 Exit to Main Menu button under your hand (and in the ☰ Menu) returns
to the home/main menu; the saved game/room stays resumable from home.

🏆 PopMash Community Leaderboard: opt-in with a username only — no email or account. Finished games record once (win = 100 pts).

Version: v1.1.9

**v1.2.1:** 🔊 Narrate button in How to Play / Rules (and the welcome slides) — tap to hear the rules read aloud, tap again to stop.
