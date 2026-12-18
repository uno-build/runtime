import { getUnoModuleNative } from '../utils'

const moduleRef = getUnoModuleNative('yoga')

export async function loadYoga() {
    return {
        Config: moduleRef.Config,
        Node: moduleRef.Node,
        ...moduleRef.Constants,
    }
}

export const Yoga = {
    loadYoga,
    ...moduleRef.Enums,
}
