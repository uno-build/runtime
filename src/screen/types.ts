export type ScreenOrientation =
    | 'any'
    | 'portrait'
    | 'portrait-primary'
    | 'portrait-secondary'
    | 'landscape'
    | 'landscape-primary'
    | 'landscape-secondary'

export type ScreenEffectiveOrientation = Exclude<ScreenOrientation, 'any' | 'portrait' | 'landscape'>
