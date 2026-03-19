# Resend email sending (Node.js SDK)

## Prerequisites

1. Create a Resend API key and verify your sending domain at [`https://resend.com/domains`](https://resend.com/domains).
2. Store the API key in the environment variable `RESEND_API_KEY`.
3. Use a verified domain in your `from` address.

Note: `RESEND_FROM` must use a domain that is actually verified in Resend (for example, if you use `send.antatlas.ai`, that subdomain must be verified too).

## Install the SDK

```bash
npm install resend
```

## Initialize the client

```ts
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);
```

## Send an email (single)

```ts
const { data, error } = await resend.emails.send({
  from: "Acme <onboarding@resend.dev>", // test-only example; use your verified domain in production
  to: ["delivered@resend.dev"], // test-only example
  subject: "Hello World",
  html: "<strong>It works!</strong>",
  idempotencyKey: `welcome-user/${userId}`, // <event-type>/<entity-id>
});

if (error) {
  console.error(error);
  return;
}

console.log(data); // { id: '...' }
```

### Idempotency keys

Use `idempotencyKey` to prevent duplicate emails when retrying safely:

- Unique per API request
- Expires after 24 hours
- Max length: 256 characters
- Pattern: `<event-type>/<entity-id>`

## Rate limiting

The default rate limit is 5 requests per second per team. If you exceed it, you’ll receive a `429` error. If needed, request a rate increase by contacting Resend support.

## React Email (optional)

If you build emails with React Email, pass the component as a function call (not JSX):

```ts
import { Resend } from "resend";
import { WelcomeEmail } from "./emails/welcome";

const resend = new Resend(process.env.RESEND_API_KEY);

const { data, error } = await resend.emails.send({
  from: "Acme <onboarding@resend.dev>",
  to: ["delivered@resend.dev"],
  subject: "Welcome",
  react: WelcomeEmail({ name: "John" }),
});
```
