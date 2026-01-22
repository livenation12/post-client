
import { BringToFront, ChartBarStacked, LayoutDashboard, Package, SquareStack } from "lucide-react"

export const sidebarItems = [
     {
          icon: LayoutDashboard,
          name: "Dashboard",
          path: "/dashboard",
     },
     {
          icon: BringToFront,
          name: "Orders",
          path: "/orders",
     },

     {
          icon: ChartBarStacked,
          name: "Categories",
          path: "/categories",
     },
]

export const adminSidebarItems = [
     {
          icon: LayoutDashboard,
          name: "Dashboard",
          path: "/admin/dashboard",
     },
     {
          icon: Package,
          name: "Products",
          path: "/admin/products",
     },
     {
          icon: SquareStack,
          name: "Categories",
          path: "/admin/categories",
     },
];