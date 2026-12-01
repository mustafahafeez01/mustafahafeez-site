# Why I use Google Secret Manager for reporting

A daily reporting job needs permission to read its figures\. I use Google Secret Manager to control access, then check the numbers separately\.

By Mustafa Hafeez · 2026-11-21

## Give the reporting job the access it needs

How much access would you give a job that only reads your daily figures? That’s what I had to decide when I put together a briefing for Travel Document Vault and my websites\. I wanted the permissions to be as narrow as the work\.

I use Google Secret Manager to store the reporting credentials and review who can retrieve them\. Once a job has a credential, the receiving service decides what it can do\. I check both, then ask a different question at the other end of the pipeline: can I trace the figure I’m looking at?

![A hand places a sealed envelope in a walnut lockbox\.](https://mustafahafeez.com/assets/images/articles/reporting-credentials-google-secret-manager/sealed-envelope.webp)

## Storage access and service actions are two separate permission checks

Think of two jobs: one reads daily metrics, the other publishes an app release\. Secret Manager checks whether a job can retrieve a credential\. The receiving service checks what that credential is authorised to do, so a reporting credential should allow only the read operations the report needs\.

**Fictional example: Two permission checks**

1. A job identifies itself\. The reporting and release jobs request credentials separately\.
2. Secret Manager checks retrieval access and returns the credential only if permitted\.
3. The receiving service checks action access and allows only authorised operations\.

If either check fails, stop the job and record which check refused it, keeping credential values out of the logs\.

Because storage access and service access fail independently, I'd test both with dummy credentials in a test environment\. The reporting job should fetch its own credential while another job's request is refused\. At the service, that credential should read the expected figures and be refused a write\.

![A closed wooden cupboard with a brass lock and four blank cards behind the glass\.](https://mustafahafeez.com/assets/images/articles/reporting-credentials-google-secret-manager/locked-cupboard.webp)

A locked walnut cupboard with blank cards\. Each card represents one credential, separating who can retrieve it from what a service allows it to do\.

## A successful refresh still cannot prove the reported figure is right

In one supervised reporting run, we checked that the refresh returned data for the expected period and verified the saved result\. That was evidence for a single run with someone present, nothing more\.

A separate Omniscope investigation showed how a clean refresh can still mislead\. Two charts appeared to show different series, yet both read from the same combined input\. We traced each chart to its input, corrected both bindings, and reopened the saved report to confirm the series stayed distinct\. A working credential and a clean refresh would have missed that\.

Before I trust a figure in a briefing, I want to know its source, which period it covers, and where to find the rows behind it\.

## Pick a figure and follow it back

Start with a period where you know the numbers\. Write down what you expect, check what the job saves, then find those same rows from the report\.

Try two other runs\. A refused credential should record a failure\. A service that answers before the requested figures arrive should leave the period pending\. The report can look empty in both cases, so give the reader a way to tell them apart\.

Pick one figure in your latest briefing\. Can you get from the report to the original rows and date without guessing which source it used?

[See how we traced and checked both charts in Omniscope\.](<https://mustafahafeez.com/blog/ai-reporting-pipeline/>)

## Sources

- [Google Cloud's Secret Manager overview](<https://docs.cloud.google.com/secret-manager/docs/overview>)

- [Google Cloud's Secret Manager best practices](<https://docs.cloud.google.com/secret-manager/docs/best-practices>)

These are my personal views and experiences\. They do not represent the views of Visokio or any other organisation\.

[Read on the website](https://mustafahafeez.com/blog/reporting-credentials-google-secret-manager/)
