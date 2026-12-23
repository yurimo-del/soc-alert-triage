# Dry runs of the clickable lo-fi: root cause clusters

23 Dec 2026. Draft, AI-assisted.

Four AI agents, one after another, clicked through four versions of the lo-fi in a browser. None of them had built it. Each one got the list of UX rules and looked for places where the prototype breaks a rule, or where no rule gives an answer. After each run the bugs were fixed and the broken paths were run again by script.

This is not a user test and not a security review. Not covered: screen readers, dark theme, real mobile use.

| Run | Version | Rules | Bugs fixed | Most important finding |
|---|---|---|---|---|
| 1 | v3 | 34 | 12 | Apply and Back sometimes landed on a screen the user never opened |
| 2 | v4 | 39 | 10 | "Go to High risk" could open an empty list |
| 3 | v5 | 48 | 8 | Alerts inside a decided cluster did not look decided |
| 4 | v6 | 48 | 7 | The second click on a tile did not return to the screen before it |

After run 4 two parts were added and checked only by script: Custom action with a reason (v7), and Reject for a cluster with a quieter look for decided work (v8). Version 8 is the one on the site: `public/lofi/root-cause-clusters.html`.

What the runs had in common: almost all bugs were about state (where I land, what stays, which number is right), not about look.
