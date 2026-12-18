import { getUnoModuleNative } from '../utils'
import type { ScreenOrientation, ScreenEffectiveOrientation } from './types'

export type { ScreenOrientation, ScreenEffectiveOrientation } from './types'

const module_ref = getUnoModuleNative<{
    getOrientation: () => ScreenEffectiveOrientation
    onChangeOrientation: (callback: ((orientation: ScreenEffectiveOrientation) => void) | null) => void
    setOrientation: (orientation: ScreenOrientation) => void
}>('screen')

const event_listeners = {
    orientation: new Set<(orientation: ScreenEffectiveOrientation) => void>(),
}

module_ref.onChangeOrientation((orientation) => {
    event_listeners.orientation.forEach((callback) => callback(orientation))
})

function addEventListener(name: 'orientation', callback: (orientation: ScreenEffectiveOrientation) => void): void {
    event_listeners[name].add(callback)
}

function removeEventListener(name: 'orientation', callback: (orientation: ScreenEffectiveOrientation) => void): void {
    event_listeners[name].delete(callback)
}

export const Screen = {
    getOrientation: module_ref.getOrientation,
    setOrientation: module_ref.setOrientation,
    addEventListener,
    removeEventListener,
}
