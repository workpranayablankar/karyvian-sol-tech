# Karyvian Solutions career-first website

## What to build
- Replace the home placeholder with a polished, responsive Karyvian Solutions website that leads with career services and presents recruitment support as a distinct secondary offering.
- Add focused pages for About, Career Services and Pricing, Recruitment Support, Contact, Privacy, Terms, and Cancellation/Refunds, with working navigation and page-specific search/social metadata.
- Make the five career services and three example-price packages clear, state that package details/prices are confirmed before payment, and make no employment or placement guarantees.
- Add separate candidate and employer enquiry forms. Validate submissions in the browser and again on the server, save accepted enquiries to Lovable Cloud, and show success only after saving succeeds. Do not expose the submitted personal data to public readers.
- Use editable content for initial example prices and service copy. Avoid invented company contact details, WhatsApp number, credentials, testimonials, employers, vacancies, or achievements; clearly mark policy text as a draft requiring owner review.

## Visual direction
Use the uploaded brief's restrained navy, royal-blue, and teal identity with spacious, credible typography, responsive navigation, accessible controls, and a professional career-guidance visual. Prioritize scannable services and clear calls to action over decorative effects.

## Technical details
- Preserve the project's TanStack Start and Tailwind v4 foundations; implement content pages as file-based routes and use existing design-system controls.
- Use Lovable Cloud for persistent enquiries. Create a least-privilege public-submission table: allow anonymous inserts only, grant no anonymous reads, and retain no public PII access. Validate with a shared Zod schema and server function; apply RLS and explicit table grants in the migration.
- Keep the business content/configuration in a small editable source module, add focused tests for the user-provided package prices and validation boundaries, and verify page rendering, route metadata, and both enquiry flows.
