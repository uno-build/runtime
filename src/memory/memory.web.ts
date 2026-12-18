function usage() {
    return {
        footprint: null,
        rss: null,
        virtual: null,
        js: null,
    }
}

function gc(..._args: unknown[]) {}

export const Memory = {
    usage,
    gc,
}
