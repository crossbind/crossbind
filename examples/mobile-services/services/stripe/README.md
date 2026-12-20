# Stripe for iOS and Android

[Set up Stripe test mode](https://docs.stripe.com/testing) and create a fresh test PaymentIntent on your server for the sample print order. The server sets the amount and currency. Enter the same account’s publishable test key or prefill it in `.env.local` using `.env.example`. Paste only that order’s PaymentIntent client secret into the device form. Keep secret API keys on your server.

Open PaymentSheet, check the amount and cancel. Re-enter the client secret and try again with a test card. Check the final payment status on your server. The app shows the sheet result and clears the secret after each attempt.

[Run the mobile services app](../../README.md)
