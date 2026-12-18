import { getUnoModuleNative } from '../utils'

// The native HTMLCanvasElement, which fills the app window.
const canvas: HTMLCanvasElement = getUnoModuleNative('canvas').element

function init(): any {
    return canvas
}

export const Canvas = {
    init,
}
