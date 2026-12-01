# Your AI agent’s instructions grew while you weren’t looking

An instruction audit found ignored scope metadata, stale guidance and safeguards lost during trimming\. Five checks for reviewing what your agent reads\.

By Mustafa Hafeez · 2026-11-12

## The rules that followed us everywhere

Ever wondered what your AI agent has already read before you type your first prompt? In one audit, we found that some rules were turning up in every session\. They were meant for particular jobs, but the loader didn’t recognise the way their scope had been written\.

I’d approved a plan to cut back the instructions for an independent project\. The files had grown one sensible addition at a time: a correction, a procedure, a note for next week\. Eventually, the agent was getting a little office history alongside the rules it needed for the job\.

Shortening the files introduced a problem of its own\. An independent review found missing safeguards and wording that conflicted with another rule\. We corrected both before committing\. I came away with two things to check whenever I trim instructions: what loads and what survives the edit\.

![An overflowing accordion folio spreads across a walnut desk while a hand selects a compact bound set of essential cards\.](https://mustafahafeez.com/assets/images/articles/ai-agent-context-cover.webp)

A conceptual illustration of accumulated instructions and a smaller core\.

## Measure the baseline before changing it

We examined fresh\-session logs and listed the files loaded on every request, with their byte sizes\. That separated the size of our instruction files from the larger amount of context already present when work began\.

For your own check, start a fresh session and inspect the context breakdown before giving the agent a task, if your tool exposes one\. Record the tool version, enabled integrations and measurement point\. Then inventory the instructions that load unconditionally\. System instructions and tool information can also occupy context; the total is not a measurement of your prose alone\.

Repeat under the same conditions after an edit\. File bytes are useful for tracking growth, but they are not an exact token count\. If the baseline is already small and the instructions are current, this may reveal little worth changing\.

## Test whether scoped rules stay scoped

In our audit, some rules described their intended scope in ordinary prose instead of the metadata the tool parsed\. They were treated as unscoped\. Correcting that mattered more than tightening their sentences\.

Check your tool's current documentation before changing the format\. In a disposable session, read a harmless file outside the intended scope and inspect which rules loaded\. Use a separate fresh session to check a matching file\. A rule left in context by an earlier task can confuse the comparison\. Treat this as a proposed diagnostic, rather than a test I am claiming we performed in this form\.

We kept rules triggered by events in the core instructions\. A requirement that applies before a particular action still needs to be available when that action involves no matching project file\.

## Re\-test claims that a capability is unavailable

A separate incident exposed guidance saying a capability was unavailable\. A live check showed it worked\. We also corrected stale counts and names that were still being supplied as current information\.

Search for statements such as 'unsupported', 'broken' or 'disabled'\. Separate factual limitations from deliberate permission boundaries\. Verify a capability with a harmless, authorised check; an instruction forbidding an action is not permission to try it\.

For a count you keep, record how to reproduce it and when it was checked\. An incorrect claim that something works tends to produce a visible failure\. A claim that something cannot work may simply prevent anyone from trying it again\.

## Move detail without losing obligations

We separated always\-needed instructions from longer detail, moving text into separate files and leaving pointers behind\. Moving a file only helps if the tool does not automatically load the whole thing through that pointer; check its loading behaviour\.

The independent review then caught the lost safeguards and conflicting guidance\. A smaller file still needed a behavioural repair\.

Before trimming, list the obligations expressed by words such as 'must', 'always' and 'never'\. Afterwards, trace each one to its new location and check when it becomes available\. Search the remaining files for contradictions\. Ask a reviewer who did not make the edit to check that mapping\. Keyword searches are a starting point: a safeguard can be expressed without any of those words\.

![Paper models labelled Core rules, Task detail and Review the move show connected instructions and a hand comparing a checklist\.](https://mustafahafeez.com/assets/images/articles/ai-agent-context-inline.webp)

Keep the obligation available at the point where it applies\. This conceptual illustration shows a compact core, connected detail and a review of the move\.

## Enforce the budget and inspect the pressure

Advice to keep the files short hadn’t held, so we added a byte\-budget check that could stop a commit\.

The main file eventually reached its limit again\. Before giving it more space, I’d see which old notes and occasional procedures are competing with the rules the agent needs every time\.

We also moved session state to disk and started new sessions at task boundaries\. This tackles a different source of buildup\. A handover needs the latest decision, the work still open and the checks left to run\. Once it starts retelling the whole conversation, it has become another file to trim\.

## Smaller context leaves other questions open

The session record reports smaller fixed context per request alongside higher total usage during a busier period with more requests\. It does not establish a cost saving\. Output quality was not measured, and the planned quality check was not recorded as completed\.

Start with one rule you believe is scoped\. Check when it loads, make one change, then repeat the observation and review the obligations\. If the rule was already loading correctly, or the relevant material still loads through another route, that would change the diagnosis\. Keep the resulting evidence alongside the instructions so the next edit has something concrete to compare\.

## The takeaway

Measure what loads, verify scope and stale facts, and preserve obligations when trimming instructions\.

## Sources

- [Claude Code documentation: path\-specific rules and loading behaviour](<https://code.claude.com/docs/en/memory#path-specific-rules>)

- [Claude Code documentation: what occupies the context window](<https://code.claude.com/docs/en/how-claude-code-works#the-context-window>)

These are my personal views and experiences\. They do not represent the views of Visokio or any other organisation\.

[Read on the website](https://mustafahafeez.com/blog/ai-agent-context-instructions/)
