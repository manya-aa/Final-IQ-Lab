# IQ Lab — Production Deployment Checklist

## Before deployment
- [ ] Confirm all IQ Lab / university / researcher / publication information is current.
- [ ] Search the repository for unintended template branding such as `MehtaLab`, `mehtalab`, or unrelated affiliations.
- [ ] Run `npm install` (or the project's existing package-manager install command).
- [ ] Run `npm run build`.
- [ ] Run `npm run preview` and test the production build locally.
- [ ] Check every route: `/`, `/research`, `/publications`, `/team`, `/contact`.
- [ ] Test direct navigation and browser refresh on each route.
- [ ] Test the contact form and verify the received email identifies IQ Lab.
- [ ] Test mobile and desktop layouts.
- [ ] Check browser console for errors/warnings.
- [ ] Verify favicon, page title, description and social metadata.
- [ ] Verify all external links and publication links.

## Deployment
This project is a frontend/static site. A backend is not required for the current setup.
Deploy the Vite production output using the hosting provider's standard Vite/static-site workflow.

## Contact form
The contact form remains client-side and uses the project's configured form provider. Keep provider configuration/secrets in environment/configuration appropriate to the provider; do not expose new private credentials in source control.

## Final smoke test
1. Open the production domain in an incognito window.
2. Visit every navigation item.
3. Refresh each route.
4. Submit the contact form with a test message.
5. Confirm the email arrives at the intended lab inbox and is labeled IQ Lab.
6. Check the site on a phone-sized viewport.
