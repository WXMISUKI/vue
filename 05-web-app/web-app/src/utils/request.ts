import router from "@/router";
import { useUserInfoStore } from "@/stores/user";
// import { useUserInfoStore } from "@/stores/user";

import axios from "axios";


// bpm run dev           npm run build
// development           production
// 开发环境               生产环境，测试环境
// 因为开发的时候会使用公司后端程序员电脑的 ip 作为服务器地址进行调试
// 项目上架后会使用云服务器地址，正式服务器地址
const isDev = process.env.NODE_ENV == 'development'
// http://10.31.160.15:3000/admindoc/#api-Admin-PostLogin

// 创建请求对象
const request = axios.create({
    baseURL: isDev ? 'http://10.31.155.245:3000/api' : 'http://10.31.155.245:3000/api',
    // baseURL: 'http://121.89.205.189:3000/api',
    // 配置请求超时的时间
    timeout: 60000
})


// 添加请求拦截器，发送数据请求之前的操作
request.interceptors.request.use(function (config) {
    // 在发送请求之前做些什么
    config.headers.token = useUserInfoStore().userinfo.token

    return config;
}, function (error) {
    // 对请求错误做些什么
    return Promise.reject(error);
});

// 添加响应拦截器，请求完成的操作
request.interceptors.response.use(function (response) {
    // 2xx 范围内的状态码都会触发该函数。
    // 对响应数据做点什么
    // console.log(response);


    return response;
}, function (error) {
    // 超出 2xx 范围的状态码都会触发该函数。
    // 对响应错误做点什么
    return Promise.reject(error);
});


interface iConfig {
    url: string
    method?: "GET" | "POST",
    data?: any
    headers?: any
}

// 封装请求方法
export default function ajax(config: iConfig) {
    /*
        url 请求地址
        method 请求方式
        data 请求参数
        headers 请求头
    */
    // 收集请求的内容
    const { url = '', method = 'GET', data = {}, headers = {} } = config

    switch (method.toUpperCase()) {
        case 'GET':
            // get 请求的时候，参数规则写法是放在 params
            return request.get(url, { params: data })
        case 'POST':
            // post 请求通过表单提交的数据
            if (headers['content-type'] == 'application/x-www-form-urlencoded') {
                // 对数据进行序列化，格式化数据
                const obj = new URLSearchParams()

                for (const key in data) {
                    obj.append(key, data[key])
                }
                return request.post(url, obj, { headers })
            }
            // 通过文件提交数据
            if (headers['content-type'] == 'multipart/form-data') {
                // 对数据进行序列化，格式化数据
                const obj = new FormData()
                for (const key in data) {
                    obj.append(key, data[key])
                }
                return request.post(url, obj, { headers })
            }

            // 通过 json 提交数据
            return request.post(url, data)
        case 'DELETE':
            // 用来删除数据的时候使用
            return request.delete(url, { data })
        case 'PUT':
            // 更新数据的时候使用
            return request.put(url, data)
        case 'PATCH':
            // 更新局部资源
            return request.patch(url, data)
        default:
            // 如果前面都不是
            return request.request(config)
    }


}
