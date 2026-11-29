import Topbar from "../Shared/Topbar";
import {
  Link,
  NavLink,
  Outlet,
  ScrollRestoration,
  useLocation,
} from "react-router-dom";
import { Layout, Menu } from "antd";
import { Content, Header } from "antd/es/layout/layout";
import { useEffect, useState } from "react";
// import Loading from "../UI/Loading";
import getActiveKeys from "../../utils/activeKey";
import { sidebarItemsGenerator } from "../../utils/sidebarItemsGenerator";
import { adminPaths } from "../../Routes/admin.route";
import logout from "/images/dashboard-logo/logout.svg";
import Sider from "antd/es/layout/Sider";
import { AllImages } from "../../../public/images/AllImages";
import { gymAdminPaths } from "../../Routes/gymAdmin.route";
import Cookies from "js-cookie";
import { decodedToken } from "../../utils/jwt";
import { useDispatch } from "react-redux";
import { clearAuth } from "../../redux/features/auth/authSlice";

const DashboardLayout = () => {
  const dispatch = useDispatch();
  const token = Cookies.get("gym_fit_plan_accessToken");
  const user = decodedToken(token);
  const location = useLocation();

  const defaultUrl =
    user?.role === "elitoppc"
      ? "/elitoppc"
      : user?.role === "admin"
      ? "/admin"
      : "/";
  const normalizedPath = location.pathname.replace(defaultUrl, "");

  const [collapsed, setCollapsed] = useState(false);

  // Use effect to handle screen resizing
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 1024) {
        setCollapsed(true);
      } else {
        setCollapsed(false);
      }
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // if (isLoading) {
  // return <Loading />;
  // }

  const activeKeys = getActiveKeys(normalizedPath);

  const handleLogout = () => {
    dispatch(clearAuth());
    Cookies.remove("gym_fit_plan_accessToken");
    window.location.href = "/signin";
    window.location.reload();
  };
  const menuItems =
    user?.role === "elitoppc"
      ? // ? sidebarItemsGenerator(adminPaths, "admin")
        sidebarItemsGenerator(adminPaths, user?.role, location)
      : user?.role === "admin"
      ? sidebarItemsGenerator(gymAdminPaths, user?.role, location)
      : [];

  menuItems.push({
    key: "logout",
    icon: (
      <img
        src={logout}
        alt="logout"
        width={16}
        height={16}
        style={{ color: "#222222", fontSize: "16px", marginRight: "5px" }}
      />
    ),
    label: (
      <div onClick={handleLogout}>
        <NavLink to="/signin">Logout</NavLink>
      </div>
    ),
  });
  return (
    <div className="h-screen bg-[#F9FAFB] ">
      <ScrollRestoration />

      <Layout className="!relative !bg-[#F9FAFB]">
        <Sider
          theme="light"
          width={280}
          trigger={null}
          breakpoint="lg"
          collapsedWidth="0"
          collapsed={collapsed}
          style={{
            position: "sticky",
            top: 10,
            height: "98vh",
            minHeight: "98vh",
            overflowY: "auto",
            backgroundColor: "#022940",
          }}
          className="!rounded-3xl ml-3"
        >
          <Link to="/">
            <img
              src={AllImages.logo}
              alt="logo"
              width={1000}
              height={1000}
              sizes="100vw"
              className="h-32 w-auto my-10 mx-auto"
            />
          </Link>

          <Menu
            mode="inline"
            defaultSelectedKeys={activeKeys}
            selectedKeys={activeKeys}
            style={{
              backgroundColor: "transparent",
              border: "none",
              paddingLeft: "6px",
              paddingRight: "6px",
            }}
            items={menuItems}
          />
        </Sider>
        <Layout>
          <Header
            style={{
              background: "#F9FAFB",
              position: "sticky",
              top: 0,
              zIndex: 999,
              marginLeft: 0,
            }}
          >
            <Topbar collapsed={collapsed} setCollapsed={setCollapsed} />
          </Header>
          <Content>
            <div className="bg-[#F9FAFB] px-2 xl:px-5 py-4 xl:py-5">
              <Outlet />
            </div>
          </Content>
        </Layout>
      </Layout>
    </div>
  );
};
export default DashboardLayout;
