import { createBrowserRouter } from "react-router-dom";
import CreateOrder from "./pages/orders/create-order";
import MainLayout from "./layouts/main-layout";

const router = createBrowserRouter([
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
          ]
     },

]);

export default router;