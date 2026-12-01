# Security operations

- Report suspected exposure privately to the repository owner; do not paste credentials in issues or pull requests.
- Previously exported Genspark badge tokens were removed from the working tree. Their scope and validity are unknown. Ask Genspark to revoke them if they grant access. Removing files does not remove historical Git objects, forks or caches.
- Audit all branches and tags with a secret scanner in redacted mode. Rotate confirmed credentials before considering coordinated history rewriting. Do not force-push without a recovery plan.
- Enable MFA on GitHub, Gmail and Formspree where supported; store recovery codes securely offline.
- In Formspree, verify allowed origins, spam filtering, rate limits, notification recipients and retention settings. Client-side validation is not a security boundary.
- Keep legacy pages out of the production publish directory. Review links and dependencies before removing them.
- Enable GitHub secret scanning and push protection where available. Review automated checks before merging.
- Serve HTTPS and configure response headers at the actual host; verify CSP and anti-framing headers in the browser.
