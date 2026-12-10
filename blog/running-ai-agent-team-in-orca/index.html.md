# One person to talk to, not five AI terminals

Juggling Codex, Antigravity and Claude drained my attention\. Putting one Orca project\-manager bot in front cut the noise while keeping approval gates\.

By Mustafa Hafeez · 2026-12-10

## Too many AI windows turned me into a message courier

Running three AI coding tools across my travel\-document app, TDV, and two websites solved one problem and created another\. Coding got quicker, yet my own head felt busier than ever\. I was bouncing between separate desktop apps for Codex, Antigravity and Claude, checking which terminal had finished, pasting context from one window to another and trying to remember which branch held which change\.

Each tool could handle a scoped task on its own\. Together, they turned me into a full\-time dispatcher\. By mid\-afternoon I was spending more energy tracking who was waiting on whom than making actual product or engineering decisions\.

To cut that cognitive load down, I moved the whole setup into [Orca](<https://orca.dev/>) and put a single project\-manager bot between myself and the specialist agents\. I named him Kay, after Sir Kay, King Arthur's steward\. On my homepage I already use the [Round Table](<https://mustafahafeez.com/#services>) as a picture for bringing different perspectives together, and Arthur's steward is the one who keeps the household running so the table can focus on the decisions\. Now I give Kay the job and pick up the conversation when he needs a decision\.

![A hand passes a cream briefing card across a walnut table to Kay, a brass robot with a burgundy sash, while three other robots work behind him\.](https://mustafahafeez.com/assets/images/articles/running-ai-agent-team-in-orca/cover-v2.webp)

An illustration of giving Kay one brief while the specialist agents work behind him\.

## One workspace cuts out the tab\-hunting

Switching from scattered desktop apps to one environment changed the daily rhythm before I even added a bot\. Orca is an open\-source desktop IDE built for running coding CLI agents side by side, including Claude Code, Codex and Google's Antigravity CLI, in isolated git worktrees\. Every task gets its own branch, its own checkout on disk and its own terminal pane, so parallel agents do not trample each other's files or force me to stash half\-finished work\.

Putting every active session into one sidebar removed a surprising amount of mental noise\. Orca shows when an agent is waiting for input in the sidebar\. It can send a completion notification for a terminal session, while a successful turn in a structured chat marks the tab and workspace as unread\.

The bigger change came from Orca Bots\. In Orca, a bot has its own name, purpose and memory, runs locally on your computer against your signed\-in coding agent plan, takes jobs from chat or external triggers, and waits in Orca whenever it needs a decision\. That gave me a single front door\. I stop opening individual worker tabs for every task and tell Kay what outcome I want across TDV or either website\.

## How Kay runs the work behind the scenes

Talking to one steward only stays calm if the team behind him follows predictable rules\. Mine splits work across three model families so no single agent marks its own homework, and I carry the Round Table theme across the lanes so every role has a clear job\. Sir Lancelot \(Codex\) takes the bulk of implementation and bug fixes in isolated git worktrees\. Sir Galahad \(Antigravity\) writes drafts and runs independent cross\-family reviews on code it did not build\. Merlin \(Claude\) steps in to inspect risky or sensitive changes where an extra pair of eyes matters\.

Kay sits in front of those specialist lanes\. When I give Kay a job, he turns it into a scoped brief with clear boundaries and an acceptance check, routes the build work to Lancelot, and then hands the finished diff to Galahad for review\. That follows the same habit I use when [checking an AI agent's changes](<https://mustafahafeez.com/blog/reviewing-ai-agent-work/>): the agent that writes a change should not be the only one verifying it\.

Every review runs under a strict one\-fix\-round cap\. Galahad lists every issue in one pass, Lancelot fixes them, and one focused re\-check confirms only that those findings are closed\. When a change touches risky or sensitive ground, Merlin inspects it too\. If anything is still blocked after the fix check, Kay stops the loop and brings the problem straight to me\. Without a cap, two well\-meaning agents can happily trade nitpicks for half an hour and burn through context without getting any closer to a merge\.

![Responsibility map showing Mustafa communicating through Kay \(Sir Kay, the Orca project\-manager bot\), which routes tasks to Sir Lancelot \(Codex\), Sir Galahad \(Antigravity\) and Merlin \(Claude\) in isolated git worktrees with a one\-fix\-round review cap and an explicit human approval gate for irreversible actions\.](https://mustafahafeez.com/assets/images/articles/running-ai-agent-team-in-orca/kay-hub-diagram.svg)

One conversation at the top keeps supervision simple while specialist agents stay separated in their own git worktrees behind a single human approval boundary\.

## Two snags on day one

On day one, I still had two things to sort out: spotting a stalled session and telling parallel sessions apart\.

First, an agent can stall silently behind a usage or permission guard\. When an unattended session hits a guard that needs my explicit word before continuing, it pauses quietly in the background\. If nobody relays that wait back to Kay, the setup looks identical to an agent that is simply thinking through a large diff\. Both Claude Code and Google Antigravity document how unattended permissions and interactive prompts diverge, and Orca's status indicators can only surface states the underlying CLI signals cleanly\. Treating any unacknowledged wait as an explicit escalation back to Kay stopped tasks from going dark\.

Second, sharing one identity per tool breaks the moment you run parallel sessions\. As soon as two Codex or two Antigravity sessions work on different repositories at the same time, labelling messages only by tool name makes it hard to see which session sent a reply or acknowledged a handoff\. Binding each session's identity to both its tool and its workspace fixed the confusion immediately\.

I also keep two limits in mind\. A handoff is pending until the receiving session confirms it has picked up the task\. A Git worktree gives the agent a separate checkout while the process retains access to the files and network available to the user account\. Orca documents a Manual permission mode for per\-command prompts\. That distinction mattered when I was [testing inside an agent sandbox](<https://mustafahafeez.com/blog/tests-inside-agent-sandbox/>) too: I had to check what the boundary actually isolated\.

## The decisions that stay with me, even on a phone

Lowering cognitive load never meant handing away judgement\. Kay handles task routing, chasing fixes and summarising results, while every external, irreversible or financial step stays behind an explicit owner gate\. Pushing to a remote repository, deploying, publishing an article, releasing an app build, changing store listings, deleting data, spending money, setting up new credentials or approving legal and privacy wording all wait for my clear yes\.

Because Orca pairs an iOS and Android mobile companion with the desktop host, those approval gates no longer chain me to my desk\. While sitting in a doctor's waiting room, I can open the mobile app, see which worktree is waiting, read Kay's short question or inspect a diff, and give an answer so work keeps moving without pulling out a laptop\. Orca's mobile docs note two honest constraints worth remembering: the app is still in beta, and it relies on the paired desktop or remote host as the source of truth\. If the host machine sleeps or loses its connection, the phone cannot invent answers on its own\.

## When one direct chat is still the better choice

A steward and three specialist lanes add structure, and structure carries a cost\. For a quick five\-line fix, a local experiment or a problem I have not properly defined yet, opening one interactive session and working directly with the code is faster and clearer\.

There is also a real usage trade\-off\. OpenAI's Codex guide says subagent workflows use more tokens than comparable single\-agent runs\. Anthropic says Claude Code subagents have their own context windows and send requests that count towards the same usage limits as the main conversation\. An Orca bot draws from the agent plan you signed in with\. If the work is small enough to hold in your head, adding a coordinator adds overhead without saving mental effort\.

Try this on two similar tasks that each need a build and an independent review\. Run one directly and let a coordinator handle the other\. Count the interruptions spent checking status, passing context or chasing handoffs, including time spent clarifying the coordinator's brief\. Keep the coordinator if it reduces those interruptions without adding review rounds or delaying a decision\. If the handoffs take as much attention as they save, use a direct chat\.

## The takeaway

Put one coordinator bot between yourself and isolated specialist agents to cut cognitive load, cap reviews at one fix round, and keep every irreversible action behind an explicit human yes\.

## Questions and answers

### Does running a project\-manager bot let AI agents push or deploy on their own?

No\. In this setup Kay coordinates scoping, builds and reviews across Lancelot, Galahad and Merlin, while pushing, deploying, publishing, releasing, store actions, deletions, spending and credential changes all wait for an explicit human yes\.

### Does Orca's git worktree isolation act as a security sandbox?

No\. Orca's supported\-agents documentation notes that a worktree isolates the git checkout and files on disk, not the operating system or network access available to the agent process\.

## Sources

- [Orca homepage: multi\-agent IDE, bots and mobile companion](<https://orca.dev/>)

- [Orca Docs: What is Orca?](<https://orca.dev/docs>)

- [Orca Docs: Bots quickstart](<https://orca.dev/docs/bots>)

- [Orca Docs: Bot security and where data stays](<https://orca.dev/docs/bots/security>)

- [Orca Docs: Mobile companion \(iOS and Android beta\)](<https://orca.dev/docs/mobile>)

- [Orca Docs: Isolated git worktrees](<https://orca.dev/docs/model/worktrees>)

- [Orca Docs: Agents, sessions and status indicators](<https://orca.dev/docs/model/agents-sessions>)

- [Orca Docs: Supported agents and worktree security boundary](<https://orca.dev/docs/agents/supported>)

- [Orca Docs: Antigravity CLI setup](<https://orca.dev/docs/agents/antigravity>)

- [Orca Docs: Notifications and inbox](<https://orca.dev/docs/notifications>)

- [OpenAI Codex documentation: Subagents and token consumption](<https://learn.chatgpt.com/docs/agent-configuration/subagents>)

- [Anthropic Claude Code documentation: Subagents and usage limits](<https://code.claude.com/docs/en/sub-agents>)

- [Anthropic Claude Code documentation: Configure permissions](<https://code.claude.com/docs/en/permissions>)

- [Google Antigravity documentation: Permissions and unattended runs](<https://antigravity.google/docs/learn/permissions-and-unattended-runs/>)

The views in this article are my own\.

[Read on the website](https://mustafahafeez.com/blog/running-ai-agent-team-in-orca/)
