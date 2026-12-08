\# Threadbase Vote Endpoint



A Prisma-powered Express API that allows users to vote on posts.



\## Endpoint



POST /posts/:id/vote



\## Features



\- Records votes using Prisma.

\- Prevents duplicate votes using a unique constraint.

\- Updates post scores atomically using a transaction.

\- Returns appropriate HTTP status codes.



\## Expected Responses



\- 201: Vote recorded successfully

\- 400: Invalid post ID

\- 404: Post not found

\- 409: User has already voted

