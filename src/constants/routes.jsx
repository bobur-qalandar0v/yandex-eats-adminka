import {
  CategoriesPage,
  DashboardPage,
  ProductDetailPage,
  ProductsPage,
} from "../pages";

export const routes = [
  {
    id: 1,
    path: "/",
    element: <DashboardPage />,
  },
  {
    id: 2,
    path: "/categories",
    element: <CategoriesPage />,
  },
  {
    id: 3,
    path: "/products",
    element: <ProductsPage />,
  },
  {
    id: 4,
    path: "/products/:id",
    element: <ProductDetailPage />,
  },
];
