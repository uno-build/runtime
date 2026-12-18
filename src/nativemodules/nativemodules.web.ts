export const NativeModules = {
    // The web has no native modules.
    get<T = any>(_name: string): T | undefined {
        return undefined
    },
}
