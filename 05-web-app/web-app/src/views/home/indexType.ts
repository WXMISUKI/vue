export interface iState {
    bannerList: iBanner[],
    navList: iNav[],
    proList: iPro[]
}
export interface iBanner {
    alt: string
    bannerid: string
    flag: boolean
    img: string
    link: string
}

export interface iNav {
    navid: number;
    title: string;
    imgurl: string;
}


export interface iPro {
    banners: string[];
    proid: string;
    category: string;
    brand: string;
    proname: string;
    originprice: number;
    sales: number;
    stock: number;
    desc: string;
    issale: number;
    isrecommend: number;
    discount: number;
    isseckill: number;
    img1: string;
    img2: string;
    img3: string;
    img4: string;
}