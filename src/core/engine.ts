import { MiddleWare, Context } from './type'

export function createMiddlewareEngine() {
    const middlewaresArray: MiddleWare[] = []

    function useMiddleware(middleware: MiddleWare) {
        middlewaresArray.push(middleware)
    }

    async function execute(ctx: Context) {
        let index: number = -1;
        async function dispatch(i: number): Promise<void> {
            if (i <= index) {
                throw new Error('next() called multiple times')
            }
            index = i
            const middleware = middlewaresArray[i]
            if (!middleware) return

            await middleware(ctx, () => dispatch(i + 1))
        }
        await dispatch(0)
    }
    return {
        useMiddleware,
        execute
    }
}
