export interface Context {
    req:any,
    res:any, 
    state :Record<string,any>
}

export type Next=()=>Promise<void>

export type MiddleWare=(

    ctx:Context,
    next:Next

)=>Promise<void> | void