import {
  DashboardOutlined,
  BranchesOutlined,
  ProductOutlined,
  PieChartOutlined,
  UserOutlined,
  TeamOutlined,
  FileOutlined,
} from "@ant-design/icons";

// function getItem(label, key, icon, children) {
//   return {
//     key,
//     icon,
//     children,
//     label,
//   };
// }

// const items = [
//   getItem("Dashboard", "1", <PieChartOutlined />),
//   getItem("Products", "2", <ProductOutlined />),
//   getItem("Users", "sub1", <UserOutlined />, [
//     getItem("Tom", "3"),
//     getItem("Bill", "4"),
//     getItem("Alex", "5"),
//   ]),
//   getItem("Team", "sub2", <TeamOutlined />, [
//     getItem("Team 1", "6"),
//     getItem("Team 2", "8"),
//   ]),
//   getItem("Files", "9", <FileOutlined />),
// ];

export const menusidebar = [
  {
    key: "/",
    icon: <PieChartOutlined />,
    label: "Dashboard",
    path: "/",
  },
  {
    key: "/products",
    icon: <ProductOutlined />,
    label: "Products",
    path: "/products",
  },
  {
    key: "/categories",
    icon: <BranchesOutlined />,
    label: "Category",
    path: "/categories",
  },
];
