# Uptown Drones LLC

Static public business website. The main entry point is `index.html`; its JavaScript lives in `site.js`. Styling is inline. Other HTML variants, root `main.js` and `style.css` are historical files, not dependencies of the main page.

## Contact requests
The quote form sends an HTTPS POST containing visitor-supplied contact and property details to Formspree. The public form identifier is not an API secret. No visitor authentication, passwords, sessions, JWTs, or backend database are implemented. Formspree account settings determine delivery, retention and abuse controls.

## Deployment and testing
Serve the site over HTTPS. Open index.html through a local HTTP server for development. Check navigation, mobile menu, layout, and form validation. Test successful and failed form submissions using a mock endpoint or a designated test form; do not send unsolicited production submissions. Check browser console for CSP violations.

## Security
See [SECURITY.md](SECURITY.md) for operational controls and incident response. Never commit private credentials or customer records. The main page restricts scripts to same-origin resources and form requests to Formspree. Inline styles remain permitted for compatibility. Configure frame-ancestors, HSTS and other response headers at the hosting provider where supported.
