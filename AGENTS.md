<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep public content in TanStack file-based routes, with shared navigation and footer in the root shell, so every page has a stable, separately shareable URL.
- Keep enquiry submissions behind server-side validation and privileged server writes, with no browser read or insert grants, to protect personal details and prevent validation bypass.
- Keep payment-proof files in a private Storage bucket and issue only short-lived, order-scoped upload links after server-side validation; email notifications must run only after persisted writes and use the managed email sender once its owned domain is configured.
