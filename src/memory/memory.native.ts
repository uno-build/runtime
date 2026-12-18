import { getUnoModuleNative } from '../utils'

const { usage, gc } = getUnoModuleNative('memory')

export const Memory = {
    usage,
    gc,
}
