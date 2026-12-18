---
name: uno-runtime
description: Build and debug JavaScript or TypeScript apps running on uno Runtime (@uno.build/runtime). Use for WebGPU rendering, native and web compatibility, runtime APIs imported from 'uno', and custom iOS modules exposed through NativeModules.
---

# uno Runtime

The native host owns the window and display clock. Hermes runs the app on a single JavaScript thread. Built-in modules expose a subset of browser APIs. Read [Architecture](architecture.mdx) and check the Limitations section of each Web API reference.

## App code

- In a CLI project, check `entry` and `assets` in `uno.config.json`. The template maps `uno` to `@uno.build/runtime`. Keep the project's imports and engine.
- Use globals for web APIs. Import `App`, `Platform`, `Canvas`, `Screen`, `VirtualKeyboard`, `Memory` and `NativeModules` from `'uno'`. Avoid internal `__unoNative` bindings.
- Use `Canvas.init()` to get the window canvas. Set its drawing buffer from the logical size and pixel ratio on startup and resize. Draw in `requestAnimationFrame`. WebGPU presents automatically.
- Use relative paths such as `fetch('assets/player.glb')` for bundled assets. Native code has no full DOM, WebGL, Web Workers or WebAssembly. The CLI supplies native Yoga for uno UI.
- Check `NativeModules.get<T>(name)` before use. It returns `undefined` on web and when the host omitted the module.

## References

Read the relevant page before relying on an API's native behavior.

- [Canvas sizing](web-apis/canvas.mdx), [assets](web-apis/fetch.mdx), [images](web-apis/images.mdx), [audio](web-apis/web-audio.mdx)
- [Animation frames](web-apis/animation-frame.mdx), [events](web-apis/events.mdx), [WebGPU](web-apis/webgpu.mdx)
- [Screen](api/screen.mdx), [VirtualKeyboard](api/virtual-keyboard.mdx), [Memory](api/memory.mdx)
- Host API: [iOS](host-api/ios.mdx), [Android](host-api/android.mdx)
- Custom modules: [iOS](custom-modules/ios.mdx), [Android](custom-modules/android.mdx)
