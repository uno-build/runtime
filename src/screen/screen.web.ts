import { getGlobalScope } from '../utils'
import type { ScreenOrientation, ScreenEffectiveOrientation } from './types'

export type { ScreenOrientation, ScreenEffectiveOrientation } from './types'

const scope = getGlobalScope()
const screen_orientation = scope.screen?.orientation
const event_listeners = {
    orientation: new Set<(orientation: ScreenEffectiveOrientation) => void>(),
}

screen_orientation?.addEventListener('change', () => {
    event_listeners.orientation.forEach((callback) => callback(screen_orientation.type))
})

function getOrientation(): ScreenEffectiveOrientation | undefined {
    return screen_orientation?.type
}

function addEventListener(name: 'orientation', callback: (orientation: ScreenEffectiveOrientation) => void): void {
    event_listeners[name].add(callback)
}

function removeEventListener(name: 'orientation', callback: (orientation: ScreenEffectiveOrientation) => void): void {
    event_listeners[name].delete(callback)
}

export const Screen = {
    getOrientation,
    addEventListener,
    removeEventListener,
    setOrientation(_orientation: ScreenOrientation): void {
        // throw new Error('Screen.setOrientation is only supported on iOS')
    },
}
