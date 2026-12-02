# brandLogo - the app logo of the bar, the mark alone on a phone

```js
brandLogo()
```

No props. Reads `rfm.phone`. Renders `appLogo` with the name "Remote File Manager" and links to the
files screen. On a phone (below `48rem`, where the shell folds) the logo is `compact`, so the bar
has room for its extras; the name stays for screen readers.
