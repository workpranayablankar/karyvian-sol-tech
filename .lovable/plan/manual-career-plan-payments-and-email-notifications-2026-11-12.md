# Manual career-plan payments and email notifications

## What will change
- Extend the existing career-plan flow: customers provide contact details, transfer via UPI, then submit the UPI reference, payment date, amount paid, and an optional payment screenshot. Save each submission as a private order with **Payment Pending** status; a screenshot alone never activates service.
- Keep the contact, career-plan, payment, and IT project submissions on the existing validated server-side save paths. After each successful save, email the admin at **pranaycreative87@gmail.com** with the submission ID, timestamp, and relevant details. Send customer confirmations to the email address they provide.
- Use Infogenify-branded app email templates, idempotent sends, and managed delivery retry/logging. Keep email sending server-only and store the admin recipient in server-only configuration.

## Boundaries and prerequisite
- No customer accounts or in-site admin screen, as requested. Therefore registration notices do not apply, and status changes made outside the site cannot automatically trigger customer emails. Payment verification and later statuses remain manual; service activation requires bank-account verification.
- The project has no configured sender domain. App emails cannot send until a real domain you own is configured; the email work will be completed after that prerequisite.
- No payment gateway or automatic payment verification will be added.

## Technical approach
- Add payment-reference, date, amount, optional screenshot location, and status fields additively to the existing plan records; store screenshots privately and validate the reference/date/amount server-side.
- Send notifications only after confirmed database saves. Collect a customer email for confirmations; do not include passwords or unnecessary sensitive details. Use temporary private links for optional screenshots rather than email attachments.
- Verify saved form/order data and the resulting email delivery events where email setup permits. Do not claim email delivery while the sender domain is unconfigured.
