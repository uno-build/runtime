export type VirtualKeyboardInputStatus = Readonly<{
    input_visible: boolean
    input_screen_x: number
    input_screen_y: number
    input_width: number
    input_height: number
}>

export type VirtualKeyboardStatus = Readonly<{
    keyboard_visible: boolean
    keyboard_screen_x: number
    keyboard_screen_y: number
    keyboard_width: number
    keyboard_height: number
}> &
    VirtualKeyboardInputStatus

export type VirtualKeyboardOptions = {
    appearance?: 'dark' | 'light' | 'default'
    input_value: string
    input_visible?: boolean
    input_placeholder?: string
    input_secure?: boolean
    input_max_length?: number
    onInputChange?: (value: string) => void
    onInputSelectionChange?: (selection: { start: number; end: number }) => void
    onInputSubmit?: (value: string) => void
    onInputBlur?: (value: string) => void
    keyboard_mode?: 'text' | 'numeric' | 'decimal' | 'email'
    keyboard_enter_key_hint?: 'enter' | 'done' | 'go' | 'next' | 'search' | 'send'
    onKeyboardChange?: (status: VirtualKeyboardStatus) => void
    getInputElement?: (options: VirtualKeyboardOptions) => {
        element: HTMLInputElement
        getStatus: () => VirtualKeyboardInputStatus
    }
}
