import { 
    Navigate
} from 'react-router-dom';

const ProtectRoute = ({ children }) => {
    console.log(children, '------');
    // 拦截请求 鉴权
    // html5 本地存储 域名的沙盒
    const islogin = localStorage.getItem('islogin') === 'true';   
    console.log(islogin);

    if (!islogin) {
        // 如果未登录，跳转到登录界面
        // 路由，设置state状态对象
        // 从哪里来?
        // location 对象
        return <Navigate to="/login" state={{ from: location.pathname }} replace />;
    }
    // 删除了这里多余的 } 
    
    return (
        <>
            ProtectRoute
            {children}
        </>
    );
};

export default ProtectRoute;