import { useEffect } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
const Sidebar = () => {
  const navigate = useNavigate();
  const urls = [
    {
      path: "/view-products",
      text: "view ",
      className: "btn btn-warning text-login mb-2 ms-2 w-100 p-2",
    },
    {
      path: "/create-products",
      text: "create ",
      className: "btn btn-warning text-login mb-2 ms-2 w-100 p-2",
    },
    {
      path: "/pagination",
      text: "Pagination ",
      className: "btn btn-warning text-login mb-2 ms-2 w-100 p-2",
    },
  ];
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };
  return (
    <>
      <div className="mt-5">
        {urls.map((item) => {
          return (
            <>
              <Link className={item.className} to={item.path}>
                {item.text}
              </Link>
            </>
          );
        })}
        <button
          onClick={handleLogout}
          className="btn btn-warning text-login mb-2 ms-2 w-100 p-2"
        >
          logout
        </button>
      </div>
    </>
  );
};


const WithAuth = (WrappedComponent:any)=>{
 return (props:any)=>{
  const token :any=JSON.parse(localStorage.getItem('token')as any)
    if(!token){
      return <Navigate to='/' />
    }
    return <WrappedComponent {...props} />
 }
}

const Layout = ({ children }: any) => {
  return (
    <>
      <div className="row">
        <div className="col-sm-2 border border-1 vh-100">
          <Sidebar />
        </div>
        <div className="col-sm-10">{children}</div>
      </div>
    </>
  );
};

export default WithAuth(Layout);
