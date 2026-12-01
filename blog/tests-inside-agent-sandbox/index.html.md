# When an AI agent cannot run your tests

Some tests worked on my machine and stopped at the agent’s sandbox\. Splitting them by what they could observe let me keep evidence from both environments\.

By Mustafa Hafeez · 2026-11-10

## The checks that couldn’t leave the machine

On my machine, the tests ran\. Inside the coding agent’s sandbox, they couldn’t get the process lists and local sockets they needed\. If you’ve ever had a test that works in one place and stops at the door in another, you’ll know why I wanted to separate the two environments\.

I still wanted the agent to check useful parts of its work before handing it back\. I kept real machine interactions in a separate host run and adapted the decision tests for the sandbox\. The awkward part came in review, when we found that a couple of replacements could pass without seeing behaviour the originals had checked\.

![A paper model testing station inside a transparent enclosure and a physical computer feed results towards a shared review notebook\.](https://mustafahafeez.com/assets/images/articles/agent-test-environments-cover.webp)

A conceptual illustration of testing inside a restricted environment and against the real machine\.

## Two questions were being tested together

Consider a tool that checks whether a background process is running\. It has to obtain a process list from the operating system, then decide whether the process it wants appears in that list\.

Those are two questions\. Can the tool make the right decision from the information it receives? And can it get the right information from the machine?

Supplied test data, often called a fixture, can answer the first question\. Give the code a known list and check its decision\. This can run inside a restricted environment without inspecting the laptop’s other processes\.

The second question needs access to the real interaction\. A supplied list cannot tell us whether the operating\-system command works\.

## What a fixture can show

This teaching example uses invented process identifiers\. The function receives another function, listProcesses, which supplies the list\. That lets a test control the input without asking the operating system\.

```
function isRunning(pid, listProcesses) {
  return listProcesses().includes(pid);
}

isRunning(42, () => [42, 73]); // true
isRunning(42, () => [73]);     // false
```

## The real command could break while those tests passed

In the first call, the supplied list contains 42, so isRunning returns true\. The second list contains only 73, so it returns false\. Together they check the present and absent decisions\.

Both would keep passing if the real process\-list command stopped working\. Neither call uses it\. That missing interaction needs its own check, for example by starting a controlled process and verifying that the real observation can find it\.

There is another question to settle when reviewing code like this\. What happens if the process list is unavailable? Returning an empty list would make an observation failure look like an absent process\. The implementation needs an explicit way to handle that uncertainty\. This is a review question, rather than a further bug found in my tooling\.

## Review found what the replacements could no longer see

One replacement test checked information it had supplied itself\. Another could see only processes it already knew about\. A stray process could slip past it, which was precisely the sort of thing I wanted a check to notice\.

That changed the split\. We kept the original operating\-system checks in a host\-only set and used fixtures to test decisions inside the sandbox\.

For each replacement, we compared what the old test could observe with what the new one could see\. Matching assertions or test counts would have left that gap hidden\.

![Use sandbox fixtures to test decisions from known inputs\. Keep host integration checks for real system interactions\. Review both results\.](https://mustafahafeez.com/assets/images/articles/agent-test-environments-flow-v2.svg)

Fixture and host checks answer separate questions about the same implementation\.

## Both test runs needed a result

The recorded final checks passed for the targeted sandbox suites and the full host run\. Each result had a different scope\. The sandbox tests covered the selected decisions using controlled inputs, and the host run supplied the broader integration evidence\.

Keeping host checks separate creates an ongoing job\. They need a clear place in the review process, otherwise a move intended to make tests runnable can quietly leave some checks behind\.

A useful handover identifies which tests ran, where they ran, the revision and the result\. If a sandbox run excludes host\-only tests, its result needs the corresponding host result alongside it\.

My broader approach to [verifying AI\-assisted development](<https://mustafahafeez.com/blog/verification-ai-assisted-development/>) starts with the behaviour I need to prove and the evidence each test can supply\.

## Ask what the test actually observes

Before replacing a dependency in a test, write down what the existing test can see\. Then ask whether the implementation could break while the replacement still passed\. Identify the check that would catch that failure and where it will run\.

A database gives another example\. A fake returned row can help test how code handles the data\. A separate integration test can establish whether the real query and connection work in the intended environment\.

In my tooling, fixtures made decision tests runnable inside the sandbox\. Keeping the host checks preserved the evidence about real process behaviour that the fixtures could not supply\.

## About this note

Based on my work adapting developer\-tooling tests for a restricted environment\. Implementation details are generalised, and the code example uses invented identifiers\.

## The takeaway

Before replacing an external dependency with a fixture, identify the real behaviour each test must still observe\.

## Sources

- [Jest documentation on replacing dependencies with mock data](<https://jestjs.io/docs/manual-mocks>)

These are my personal views and experiences\. They do not represent the views of Visokio or any other organisation\.

[Read on the website](https://mustafahafeez.com/blog/tests-inside-agent-sandbox/)
