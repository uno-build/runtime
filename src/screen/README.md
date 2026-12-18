# Screen

Read the current screen orientation and subscribe to orientation changes:

```ts
import { Screen } from 'uno'

console.log(Screen.getOrientation())

function onChange(orientation) {
    console.log(orientation)
}

Screen.addEventListener('orientation', onChange)

// Stop listening when the consumer is disposed.
Screen.removeEventListener('orientation', onChange)
```

Orientation values are `portrait-primary`, `portrait-secondary`,
`landscape-primary`, and `landscape-secondary`. Listeners receive the orientation
string directly. Registering the same callback twice does not duplicate it.
Registration does not emit the initial value; use `getOrientation()` to read it.

## Web limitations

- `setOrientation()` is a no-op. It does not rotate or lock the screen, and it
  does not throw an error.
- Reading and observing orientation depend on the browser's
  [Screen Orientation API](https://developer.mozilla.org/en-US/docs/Web/API/ScreenOrientation).
  The module reads `screen.orientation.type` and listens for its `change` event.
- If `screen` or `screen.orientation` is unavailable, `getOrientation()` returns
  `undefined`. Listeners can still be added and removed, but receive no events.
  There is no fallback to sensors, legacy orientation events, or viewport dimensions.
- The reported value describes screen orientation, not physical device movement.
  The module does not use `deviceorientation` or request sensor permissions.
- Resizing the browser window or canvas is not an orientation change. Use the window's
  `resize` event, `addEventListener('resize', callback)`, to react to size changes.

