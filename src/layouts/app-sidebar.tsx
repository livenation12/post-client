import { Button } from "@/components/ui/button"
import {
     Sidebar,
     SidebarContent,
     SidebarFooter,
     SidebarGroup,
     SidebarGroupContent,
     SidebarGroupLabel,
     SidebarHeader,
     SidebarMenuButton,
     SidebarMenuItem,
} from "@/components/ui/sidebar"
import { BringToFront, ChartBarStacked, LayoutDashboard } from "lucide-react"
import { NavLink } from "react-router-dom"



const menuItems = [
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

export default function AppSidebar() {


     return (
          <Sidebar>
               {/* <SidebarHeader className="border-b">
                    <h2 className="text-lg font-semibold tracking-tight text-center">POS System</h2>
               </SidebarHeader> */}
               <SidebarContent>
                    <SidebarGroup>
                         {/* <SidebarGroupLabel>Utilities</SidebarGroupLabel> */}
                         <SidebarGroupContent>
                              <NavLink to="/orders/create-order">
                                   <SidebarMenuButton asChild>
                                        <Button variant="outline" className="h-10 rounded-full">Create Order</Button>
                                   </SidebarMenuButton>
                              </NavLink>
                         </SidebarGroupContent>
                    </SidebarGroup>
                    <SidebarGroup />
                    <SidebarGroup>
                         <SidebarGroupLabel>Menu</SidebarGroupLabel>
                         <SidebarGroupContent>
                              {menuItems.map((item) => (
                                   <SidebarMenuItem key={item.name}>
                                        <SidebarMenuButton>
                                             <NavLink to={item.path} className="w-full"><item.icon className="mr-1 h-4 w-4 inline" /> {item.name}</NavLink>
                                        </SidebarMenuButton>
                                   </SidebarMenuItem>
                              ))}
                         </SidebarGroupContent>
                    </SidebarGroup>
               </SidebarContent>
               <SidebarFooter />
          </Sidebar>
     )
}
