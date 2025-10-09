import React, { useState } from "react";
import {
  DesktopOutlined,
  FileOutlined,
  PieChartOutlined,
  TeamOutlined,
  UserOutlined,
  ProductOutlined,
} from "@ant-design/icons";

import { Layout, Menu, theme } from "antd";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import { routes } from "../constants/routes";
import { menusidebar } from "../constants/menusidebar";
import Header from "./Header";
import { NotFoundPage } from "../pages";

const { Content, Footer, Sider } = Layout;

function getItem(label, key, icon, children) {
  return {
    key,
    icon,
    children,
    label,
  };
}

const items = [
  getItem("Dashboard", "1", <PieChartOutlined />),
  getItem("Products", "2", <ProductOutlined />),
  getItem("Users", "sub1", <UserOutlined />, [
    getItem("Tom", "3"),
    getItem("Bill", "4"),
    getItem("Alex", "5"),
  ]),
  getItem("Team", "sub2", <TeamOutlined />, [
    getItem("Team 1", "6"),
    getItem("Team 2", "8"),
  ]),
  getItem("Files", "9", <FileOutlined />),
];

function Main() {
  const location = useLocation();

  const [collapsed, setCollapsed] = useState(true);

  return (
    <>
      <Layout style={{ minHeight: "100vh" }}>
        <Sider
          collapsible
          collapsed={collapsed}
          onCollapse={(value) => setCollapsed(value)}
        >
          <Menu
            theme="dark"
            defaultSelectedKeys={[location.pathname]}
            mode="inline"
            items={menusidebar.map((item) => ({
              ...item,
              label: <Link to={item.path}>{item.label}</Link>,
            }))}
            // items={items}
          />
        </Sider>
        <Layout className="custom-layout">
          <Header />
          <Content style={{ margin: "24px 16px", minHeight: "280px" }}>
            <Routes>
              {routes.map((item) => (
                <Route key={item.id} path={item.path} element={item.element} />
              ))}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Content>
          {/* <Footer style={{ textAlign: "center" }}>
            Ant Design ©{new Date().getFullYear()} Created by Ant UED
          </Footer> */}
        </Layout>
      </Layout>
    </>
  );
}

export default Main;
