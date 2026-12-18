function init(canvasElement?: any): any {
    if (canvasElement === undefined) {
        canvasElement = document.querySelector('canvas')
        if (canvasElement === null) {
            throw new Error(
                'No canvas element found. Please provide a canvas element to initialize.',
            )
        }
    }

    const getContext = canvasElement.getContext.bind(canvasElement)
    canvasElement.getContext = (context_type: string, context_attributes?: any) =>
        getContext('webgpu', context_attributes)

    return canvasElement
}

export const Canvas = {
    init,
}
