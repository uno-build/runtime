import { getGlobalScope } from '../utils'
import type { VirtualKeyboardInputStatus, VirtualKeyboardStatus, VirtualKeyboardOptions } from './types'

export type { VirtualKeyboardInputStatus, VirtualKeyboardStatus, VirtualKeyboardOptions } from './types'

const scope = getGlobalScope()
const HIDDEN_INPUT_STATUS: VirtualKeyboardInputStatus = {
    input_visible: false,
    input_screen_x: 0,
    input_screen_y: 0,
    input_width: 0,
    input_height: 0,
}
const HIDDEN_KEYBOARD_STATUS = {
    keyboard_visible: false,
    keyboard_screen_x: 0,
    keyboard_screen_y: 0,
    keyboard_width: 0,
    keyboard_height: 0,
}
const state = {
    default_input: null as HTMLInputElement | null,
    closeInput: undefined as (() => void) | undefined,
    editing: false,
    keyboard_status: HIDDEN_KEYBOARD_STATUS,
    getInputStatus: (): VirtualKeyboardInputStatus => HIDDEN_INPUT_STATUS,
    onKeyboardChange: undefined as VirtualKeyboardOptions['onKeyboardChange'],
}

const virtual_keyboard = scope.navigator?.virtualKeyboard

function readKeyboardStatus() {
    const rect = virtual_keyboard.boundingRect
    if (rect.width === 0 || rect.height === 0) {
        return HIDDEN_KEYBOARD_STATUS
    }
    return {
        keyboard_visible: true,
        keyboard_screen_x: rect.x,
        keyboard_screen_y: rect.y,
        keyboard_width: rect.width,
        keyboard_height: rect.height,
    }
}

function onGeometryChange() {
    const previous_status = state.keyboard_status
    const next_status = readKeyboardStatus()
    if (
        previous_status.keyboard_visible === next_status.keyboard_visible &&
        previous_status.keyboard_screen_x === next_status.keyboard_screen_x &&
        previous_status.keyboard_screen_y === next_status.keyboard_screen_y &&
        previous_status.keyboard_width === next_status.keyboard_width &&
        previous_status.keyboard_height === next_status.keyboard_height
    ) {
        return
    }

    state.keyboard_status = next_status
    const { onKeyboardChange } = state
    if (!next_status.keyboard_visible && !state.editing) {
        state.onKeyboardChange = undefined
    }
    onKeyboardChange?.(status())
}

if (virtual_keyboard !== undefined) {
    virtual_keyboard.overlaysContent = true
    state.keyboard_status = readKeyboardStatus()
    virtual_keyboard.addEventListener('geometrychange', onGeometryChange)
}

function status(): VirtualKeyboardStatus {
    const input_status = state.getInputStatus()
    return {
        ...state.keyboard_status,
        ...(input_status.input_visible ? input_status : HIDDEN_INPUT_STATUS),
    }
}

function createInput(): HTMLInputElement {
    const element = scope.document.createElement('input')
    element.style.position = 'fixed'
    element.style.width = '1px'
    element.style.height = '1px'
    element.style.opacity = '0'
    element.style.pointerEvents = 'none'
    element.style.left = '0'
    element.style.bottom = '0'
    element.tabIndex = -1
    scope.document.body.appendChild(element)
    return element
}

function getDefaultInputElement({
    input_value,
    input_placeholder = '',
    input_secure = false,
    keyboard_mode = 'text',
    keyboard_enter_key_hint = 'done',
    input_max_length,
}: VirtualKeyboardOptions) {
    const type = input_secure ? 'password' : 'text'
    if (
        state.default_input !== null &&
        (state.default_input.type !== type ||
            state.default_input.inputMode !== keyboard_mode ||
            state.default_input.enterKeyHint !== keyboard_enter_key_hint)
    ) {
        state.default_input.remove()
        state.default_input = null
    }
    if (state.default_input === null) {
        state.default_input = createInput()
    }
    const input = state.default_input
    input.value = input_value
    input.placeholder = input_placeholder
    input.type = type
    input.inputMode = keyboard_mode
    input.enterKeyHint = keyboard_enter_key_hint
    if (input_max_length === undefined) {
        input.removeAttribute('maxlength')
    } else {
        input.maxLength = input_max_length
    }
    return { element: input, getStatus: () => HIDDEN_INPUT_STATUS }
}

function open(options: VirtualKeyboardOptions) {
    close()
    const {
        getInputElement = getDefaultInputElement,
        appearance = 'default',
        onInputChange,
        onInputSelectionChange,
        onInputSubmit,
        onInputBlur,
        onKeyboardChange,
    } = options
    const { element: input, getStatus } = getInputElement(options)
    input.style.colorScheme = appearance === 'default' ? 'inherit' : appearance
    state.getInputStatus = getStatus
    state.onKeyboardChange = onKeyboardChange
    state.editing = true
    function onBlur() {
        const value = input.value
        close()
        onInputBlur?.(value)
    }
    function onInput() {
        onInputChange?.(input.value)
    }
    function onSelectionChange() {
        const start = input.selectionStart
        const end = input.selectionEnd
        if (start !== null && end !== null) {
            onInputSelectionChange?.({ start, end })
        }
    }
    function onKeyDown(event: KeyboardEvent) {
        if (event.key === 'Enter' && !event.isComposing) {
            event.preventDefault()
            const submitted_value = input.value
            close()
            onInputSubmit?.(submitted_value)
        }
    }
    input.addEventListener('blur', onBlur)
    input.addEventListener('input', onInput)
    input.addEventListener('selectionchange', onSelectionChange)
    input.addEventListener('keydown', onKeyDown)
    input.focus({ preventScroll: true })
    state.closeInput = () => {
        input.removeEventListener('blur', onBlur)
        input.removeEventListener('input', onInput)
        input.removeEventListener('selectionchange', onSelectionChange)
        input.removeEventListener('keydown', onKeyDown)
        input.blur()
    }
}

function close() {
    state.editing = false
    if (!state.keyboard_status.keyboard_visible) {
        state.onKeyboardChange = undefined
    }
    const { closeInput } = state
    state.closeInput = undefined
    closeInput?.()
}

export const VirtualKeyboard = {
    open,
    close,
    status,
}
