//以后关于用户或者管理员所有请求
// import ajax from '../utils/request'
// @就是到src的目录
import ajax from '@/utils/request'

// 登录接口
export function loginFn(data) {
  return ajax({url:'/admin/login',
    method:'post',
    data
  })
}

// 封装一个获取用户列表的接口信息
export function getUserListFn() {
  return ajax({
    url:'/user/list',
  })
}

// 获取管理员列表权限
export function getAdminListFn() {
  return ajax({
    url:'/admin/list',
  })
}
// 添加管理员
export function addAdminFn(data) {
  return ajax({
    url:'/admin/add',
    method:'post',
    data
  })
}

// 修改管理员
export function updateAdminFn(data) {
  return ajax({
    url:'/admin/update',
    method:'post',
    data
  })
}