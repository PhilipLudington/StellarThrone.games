# Latest Posts points to the dev blog when it has nothing to show (2026-12-10)

**Decided by:** Philip, 2026-12-10 · **Status:** Decided
**Led to:** PR 1, the PLAN.md Next Up line "Latest Posts shows only Stellar Throne posts"

## What prompted it
On 2026-12-09 Philip asked to restrict the Latest Posts box on www.stellarthrone.games to
Stellar Throne posts: *"let's restrict what is displayed to Stellar Throne on
StellarThrone.games"*. The box reads the MrPhilGames.com blog feed and keeps only posts
tagged `stellar-throne`. The plan said to link to the blog when no post carries the tag,
but not how that looks, or what the box shows when the feed cannot be loaded at all. The
box had been showing "Unable to load posts" for every visitor, because the three relay
services it fetched the feed through had all stopped working.

## What we weighed
Nothing to show (no tagged post):
- **Grey, calm text with a link to the blog** — reads as "nothing here yet", not as a
  fault. Chosen.
- **The same words in the red error style** — would tell visitors something broke when
  nothing did.
- **Other wording** — not needed.

Feed cannot be loaded (network down, blog site errors):
- **Keep the red "Unable to load posts at this time." and add the blog link under it** —
  honest about the failure and still gives a visitor somewhere to go. Chosen.
- **Keep the red message alone** — a dead end.
- **Show the calm empty text instead** — hides that anything failed.

## What we decided, and why
When no Stellar Throne post is in the feed, the box shows grey text: "No Stellar Throne
posts yet. Read the dev blog at mrphilgames.com/blog", the link opening in a new tab like
the post cards. When the feed cannot be loaded, the red "Unable to load posts at this
time." stays and the same mrphilgames.com/blog link goes under it. Either way a visitor
is never left at an empty box or a dead end.

## What it does not settle
- Whether the site should ever show posts from other games: Philip's 2026-12-09 word
  keeps it to Stellar Throne.
- A Stellar Throne-only blog page, if MrPhilGames.com adds one, could replace the
  `/blog` link.
