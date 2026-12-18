export function getGlobalScope(): any {
    if (typeof globalThis !== 'undefined') {
        return globalThis as any
    }

    if (typeof self !== 'undefined') {
        return self as any
    }

    if (typeof window !== 'undefined') {
        return window as any
    }

    if (typeof global !== 'undefined') {
        return global as any
    }

    return {}
}

export function getUnoModuleNative<T = any>(moduleName: string): T {
    const uno = getGlobalScope().__unoNative
    return uno[moduleName] as T
}
