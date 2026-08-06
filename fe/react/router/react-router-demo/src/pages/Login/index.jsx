import {
    // 代码里重定向
    // Navigate 组件 配置的时候
    useNavigate,
    useLocation
} from 'react-router-dom'
const Login = () => {
    // 跳转
    const navigate = useNavigate();
    const location = useLocation();
    // /login   form 对象为空
    // /post/new 从这里来 -> login  from对象
    // 可选链运算符 es11 
    const from = location.state?.from || '/';   

    function handleSubmit(e) {
        e.preventDefault(); // 阻止默认提交
        // 原生的表单数据对象
        const formData = new FormData(e.currentTarget);
        const username = formData.get('username');
        const password = formData.get('password');
        if (!username || !password) {
            alert('请输入用户名和密码');
            return;
        }

        if (username === 'admin' && password === '123456') {
            localStorage.setItem('islogin', 'true');
            // navigate(from);
            // 浏览器访问留下历史记录的 history 栈
            // 浏览器前进，后退导航
            // 登录成功后，如果还能返回登录页面，用户就会懵
            // 把用户当小白， replace 跳转到新页面的同时
            // 将新页面的历史记录替换掉/login 的访问记录
            navigate(from, { replace: true });
        } else {
            alert('用户名或密码错误');
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <h1>登录</h1>
            <input 
            name="username" 
            placeholder="请输入用户名" 
            // html5 表单增强属性  type="range"
            required />
            <input name="password" placeholder="请输入密码" required  />
            <button type="submit">登录</button>
        </form>
    )
}

export default Login