
interface iAdmin {
    adminname: string,
    password: string
}

interface iAdmin {
    // adminname: number,
    role: number
}

// ts 中可以将两个同名的 interface自动合并，合并的时候需要注意如果遇到相同
// 属性名称，那么类型一定要保持一致,或者直接不写即可
const admin: iAdmin = {
    adminname: 'admin',
    password: '123456',
    role: 1
}