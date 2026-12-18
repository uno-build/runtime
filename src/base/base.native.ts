import { getUnoModuleNative } from '../utils'

const { PLATFORM } = getUnoModuleNative('base')

export const Platform = {
    OS: PLATFORM,
}

// uno bundle writes the version of the app in uno.config.json, so an update of the bundle brings its own.
declare const __UNO_APP_VERSION__: string | undefined

export const App = {
    version: __UNO_APP_VERSION__,
}
