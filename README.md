# AZALITA website prototype

Open `dist/index.html` in a browser. There are no build steps or runtime dependencies. Alternatively, run `python3 -m http.server 8000 --directory dist` and visit `http://localhost:8000`.

The homepage, eight experience pages, questionnaire and consultation flow use hash routes for compatibility with static hosting. The questionnaire uses the visitor’s goal, duration, destination, budget and preferences to generate an illustrative wellness direction. Contact details are optional in the questionnaire. The concierge form prepares a downloadable text brief. Form data stays in the page until it is closed or reloaded. Nothing is transmitted or saved to a server.

Bundled WebP images are generated editorial concepts. Fonts are loaded from Google Fonts with local fallbacks. The collection focuses on Thailand. Membership and the partner collection are prospective. Map outline from Natural Earth via world.geo.json.
