import { getUnoModuleNative } from '../utils'
import type { VirtualKeyboardStatus, VirtualKeyboardOptions } from './types'

export type { VirtualKeyboardInputStatus, VirtualKeyboardStatus, VirtualKeyboardOptions } from './types'

export const VirtualKeyboard = getUnoModuleNative<{
    open: (options: VirtualKeyboardOptions) => void
    close: () => void
    status: () => VirtualKeyboardStatus
}>('virtualkeyboard')
