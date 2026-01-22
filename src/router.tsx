import { createBrowserRouter } from "react-router-dom";
import CreateOrder from "./pages/orders/create-order";
import MainLayout from "./layouts/main-layout";
import Login from "./pages/auth/login";
import AdminMainLayout from "./layouts/admin/admin-main-layout";
import ProductPage from "./pages/admin/products/product-page";
import CategoryPage from "./pages/admin/categories/category-page";

const router = createBrowserRouter([
     {
          path: "/login",
          element: <Login />,
     },
     {
          path: "/",
          element: <MainLayout />,
          children: [
               {
                    path: "/orders",
                    element: <h1>Orders</h1>,
               },
               {
                    path: "/orders/create-order",
                    element: <CreateOrder />
               },
               {
                    path: "/contact",
                    element: <h1>Contact</h1>,
               },
          ],


     },
     /* ADMIN ROUTES */
     {
          path: "/admin",
          element: <AdminMainLayout />,
          children: [
               {
                    path: "products",
                    element: <ProductPage />
               },
               {
                    path: "categories",
                    element: <CategoryPage />
               },
               {
                    path: "orders",
                    element: <h1>Orders</h1>
               }

          ]
     }

]);

export default router;

