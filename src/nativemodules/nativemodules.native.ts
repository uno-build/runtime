import { getUnoModuleNative } from '../utils'

export const NativeModules = {
    // The API of a module that the host installed with installModule(name), or undefined without one.
    get<T = any>(name: string): T | undefined {
        return getUnoModuleNative(`nativemodule.${name}`)
    },
}
