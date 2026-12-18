# VirtualKeyboard

`VirtualKeyboard.open(options)` accepts the following input and keyboard options:

| Option | Category | Behavior |
| --- | --- | --- |
| `input_value` | Input | Required initial text. |
| `appearance` | Input / Keyboard | `dark`, `light`, or `default` (default). On iOS, sets the keyboard and input bar appearance; `default` inherits the app appearance. On web, sets the input's CSS `color-scheme`; `default` inherits the page scheme. Applies to custom inputs too, but does not guarantee the system keyboard appearance or override explicit CSS colors. |
| `input_visible` | Input | Shows the native iOS input bar. Defaults to `true`. Setting it to `false` keeps keyboard input and callbacks active without displaying the bar. Ignored on web. |
| `input_placeholder` | Input | Hint text for an empty input. Defaults to an empty string. |
| `input_secure` | Input | Enables password entry. Defaults to `false`. |
| `input_max_length` | Input | Optional non-negative integer limiting the input length. Does not truncate the initial value. |
| `getInputElement` | Input | Optional web-only function returning `{ element, getStatus }`. See below. |
| `onInputChange` | Input | Receives the updated text when the input value changes. |
| `onInputSelectionChange` | Input | Receives `{ start, end }` when the input selection changes, including cursor movement without text changes. Offsets are zero-based UTF-16 code units; equal offsets indicate the cursor position. On iOS, also reports the selection when opening a session. Custom web inputs must support the DOM selection APIs. |
| `onInputSubmit` | Input | Receives the current text when the keyboard's return action confirms the input. |
| `onInputBlur` | Input | Receives the current text when the input loses focus. Submitting, calling `VirtualKeyboard.close()`, or replacing a session does not emit this callback. |
| `keyboard_mode` | Keyboard | `text`, `numeric`, `decimal`, or `email`. Defaults to `text`. |
| `keyboard_enter_key_hint` | Keyboard | `enter`, `done`, `go`, `next`, `search`, or `send`. Defaults to `done`. On iOS, `enter` uses the standard Return key; numeric and decimal keyboards do not use this hint. |
| `onKeyboardChange` | Keyboard | Receives the complete `VirtualKeyboardStatus` when keyboard visibility or geometry changes. On web, requires `navigator.virtualKeyboard`. |

On iOS, calling `open` while editing replaces the session's value, options, and
callbacks while keeping the native input focused. The keyboard configuration is
refreshed without closing it first. When transferring focus between app inputs,
call `open` for the next input without calling `close` from the previous input's
blur handler. Call `close` when focus leaves the inputs.

macOS has no on-screen keyboard, as in desktop browsers: `keyboard_visible` stays `false`,
`onKeyboardChange` is never called, and `keyboard_mode` and `keyboard_enter_key_hint` do not
apply. Return submits the input. With `input_visible`, the native input bar spans the bottom of
the window, where the iOS bar rests while its keyboard is hidden; `appearance` sets its appearance.
Moving the focus to another control emits `onInputBlur`.

On Android the native input bar rests on the keyboard as on iOS, and `open` while editing also keeps it
focused. The keyboard covers the app, whose canvas keeps its size. `appearance` sets the colors of the
bar, while the keyboard follows the theme of the system. `keyboard_enter_key_hint` applies to every
`keyboard_mode`. The back button, which hides the keyboard, ends the session with `onInputBlur`. The
keyboard rectangle includes the navigation bar that the system shows under it.

## Status

`VirtualKeyboard.status()` always returns a new `VirtualKeyboardStatus` object with all ten fields,
including before the first `open` and after both elements are hidden:

```ts
{
    keyboard_visible: false,
    keyboard_screen_x: 0,
    keyboard_screen_y: 0,
    keyboard_width: 0,
    keyboard_height: 0,
    input_visible: false,
    input_screen_x: 0,
    input_screen_y: 0,
    input_width: 0,
    input_height: 0,
}
```

Each hidden element has `visible: false` and zero coordinates and dimensions.
The two visibility flags are independent. The keyboard rectangle excludes the
input. On iOS, the input rectangle covers the complete native input bar, including
its padding, in window points. On macOS, it uses the points of the window's content
area with a top-left origin, matching the canvas coordinates. With `input_visible: false`,
all input fields stay zero. On web, keyboard coordinates use viewport CSS pixels; without
`navigator.virtualKeyboard`, the keyboard fields stay at their hidden values.

For a layout with the input bar directly above the keyboard, the app can compute
its available height without checking for missing metrics:

```ts
const status = VirtualKeyboard.status()
const available_height = viewport_height - status.keyboard_height - status.input_height
```

`onKeyboardChange` receives the same complete status, including the input state at
the time of the keyboard change. Input-only changes do not emit this event. Calling
`status()` does not emit events. Closing an editing session does not mark the
keyboard hidden until the platform reports that it is hidden.

`VirtualKeyboard` replaces `Keyboard`, and the `VirtualKeyboard*` types replace the `Keyboard*` types.
`VirtualKeyboard.status()` replaces `Keyboard.metrics()` and `Keyboard.isVisible()`;
`VirtualKeyboardStatus` replaces `KeyboardMetrics`.

## Custom web input

`getInputElement(options)` is an optional, synchronous web-only function called on
every `open` with the complete options object. It returns:

```ts
{
    element: HTMLInputElement,
    getStatus: () => VirtualKeyboardInputStatus,
}
```

`element` must be attached to the DOM and ready to focus. The consumer owns its
creation, reuse, replacement, styles, configuration (including the element's
`value` and keyboard attributes), and removal. `VirtualKeyboard` manages focus and session
events without replacing existing event handlers. Closing a session leaves the
element in the DOM.

`getStatus()` must synchronously return all five input fields:

```ts
{
    input_visible: true,
    input_screen_x: 0,
    input_screen_y: 448,
    input_width: 400,
    input_height: 52,
}
```

It measures the area the app wants to reserve for the input, which may include a
surrounding container. Use viewport CSS pixels, matching the keyboard fields. The
function must read the current state without side effects. The runtime calls it on
every `status()` query and when preparing an `onKeyboardChange` payload. When
`input_visible` is `false`, the runtime reports zero input coordinates and dimensions.

The latest provider remains available to `status()` after editing ends, because a
consumer-owned input may still be visible. The next `open` replaces it. The
consumer should update the state read by `getStatus()` when hiding or removing its
input. No input polling or extra change notifications are used.

Without `getInputElement`, `VirtualKeyboard` creates, configures, and reuses its hidden
input, whose status always has `input_visible: false` and zero geometry. Native
iOS ignores `getInputElement` and measures its own input bar.
