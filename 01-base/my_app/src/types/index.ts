// 定义一个接口用于限制person对象具体属性
export interface iPerson{
    id:string,
    name:string,
    age:number,
}
// 一个自定义类型
export type PersonsType=Array<iPerson>