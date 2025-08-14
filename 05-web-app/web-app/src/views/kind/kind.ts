import type { iPro } from "../home/indexType"

export interface iState {
    categoryList: string[],
    brandList: iBrand[],
    proList: iPro[]
}


export interface iBrand {
    brand: string
}
