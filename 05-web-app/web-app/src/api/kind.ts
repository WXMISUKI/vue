import ajax from "@/utils/request";

// 获取所有类型
export function getCategoryListFn() {
    return ajax({
        url: '/pro/categorylist'
    })
}

// 根据类型获取到商品的品牌
export function getCategoryBrandListFn(data: { category: string }) {
    return ajax({
        url: '/pro/categorybrandlist',
        data
    })
}

// 获取某分类下某品牌的商品列表
export function getCategoryBrandProListFn(data: { category: string, brand: string }) {
    return ajax({
        url: '/pro/categorybrandprolist',
        data
    })
}