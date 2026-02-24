# Contact form – receive at alphawavesolutions5@gmail.com

Form submissions are sent with **Resend** to the email in `.env`.

## Setup (already done in this project)

- **RESEND_API_KEY** = your Resend API key  
- **CONTACT_RECIPIENT_EMAIL** = alphawavesolutions5@gmail.com  

Both are in `.env`. No other config needed for the app.

## Run it

**Local:**

1. Terminal 1: `npm run dev:api`
2. Terminal 2: `npm run dev`
3. Submit the form – the request goes to your API, which uses Resend to email **CONTACT_RECIPIENT_EMAIL**.

**Production (e.g. Vercel):**  
Add `RESEND_API_KEY` and `CONTACT_RECIPIENT_EMAIL` in the project’s environment variables. The `api/send-contact` serverless function will use them.

---

If Resend returns an error (e.g. about sender/recipient), verify your domain at [resend.com/domains](https://resend.com/domains) and set **CONTACT_FROM_EMAIL** in `.env` to an address on that domain (e.g. `Alpha Wave Solutions <contact@yourdomain.com>`).
