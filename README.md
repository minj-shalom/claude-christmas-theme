# claude-christmas-theme

An elegant Christmas look for Claude, drawn in the desktop app: deep evergreen by night and warm ivory by day, with a quiet, grown-up feel.

- **Backdrop:** soft champagne-gold bokeh with a few red glows, fine slow snow, a far line of firs, a hairline wire of tiny lights with red ribbons and hanging gold stars, a fir branch with glass baubles, a slender natural fir with warm lights, and brass candlesticks with ivory tapers.
- **Messages:** your messages sit in deep burgundy with a thin gold edge; Claude's replies and tool rows get a faint gold border; serif type.
- **Sound** (off until you press the speaker button in the session title bar): a hushed pad, faint wind and the odd celesta note, with soft bell cues.
- **Status line:** a small "Noël · D-N" countdown to December 25.

Light and dark follow the app's own appearance setting.

## Install

At the prompt of a terminal session:

```
/plugin install christmas --marketplace minj-shalom/claude-christmas-theme
```

From a shell:

```
claude plugin install christmas --marketplace minj-shalom/claude-christmas-theme
```

In the desktop app, where `/plugin` does not run: click **+** next to the prompt box, then **Plugins**, **Add marketplace** with `minj-shalom/claude-christmas-theme`, then **Add plugin**.

Choose the user scope to have it in every session.

## Use

The theme applies when a session starts. Switch it with:

```
/asap-theme xmas    # Christmas look
/asap-theme off     # back to the default look
```

If the app does not take a part of the theme (bubbles or sound), that part is skipped and the rest still applies; `/asap-theme xmas` says what was applied.

## Files

- `hooks/register.tsx`: colors, bubbles, sound, the `/asap-theme` command.
- `hooks/scene.ts`: the backdrop, one generated SVG.
- `hooks/make-colors.js`: the design system's color helper, unchanged.

Released under the MIT License.
