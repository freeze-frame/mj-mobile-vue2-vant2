// 导入axios
import axios from 'axios'
// 配置
const request = axios.create({
  baseURL: 'http://interview-api-t.itheima.net',
  timeout: 5000
})
// 后期，配置拦截器等

// 导出

export default request
