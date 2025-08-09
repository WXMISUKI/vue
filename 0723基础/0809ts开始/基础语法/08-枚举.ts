// 枚举

// 定义一个枚举
enum Color {
    red = 'red',
    blue = 'blue'
}

console.log(Color.blue);

// 定义的时候只设置第一个值类型为数字类型，后续的值会进行自增
enum eNum {
    a = 10000,
    b,
    c,
    d,
    e,
    f
}

// eNum.d

/*
    enum 枚举是对 JavaScript 标准数据类型的一个补充
    使用枚举类型可以给一组数据赋予友好的名称
*/
