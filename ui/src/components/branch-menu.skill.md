# branchMenu - the branch chip of the app bar, a worktree switcher when there are several

```js
branchMenu()
```

No props. Reads `rfm.git`, `rfm.phone` and `rfm.api`. Renders nothing outside a repository, a button to the git
status with one worktree, and a `menuButton` of worktrees plus "Git status" with more. Switching a
worktree posts to `/api/git/switch-worktree` and reloads the page on the files screen.

The trigger shows the branch name and the ahead, behind and change counts. On a phone (`rfm.phone`)
it shows the branch icon and the change count only, so the phone bar does not overflow; its
accessible name then carries the branch name.
