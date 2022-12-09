export interface API {
    path: string
    handler: (...args) => void
}