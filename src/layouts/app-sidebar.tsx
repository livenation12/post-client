import { Button } from "@/components/ui/button"
import {
     Sidebar,
     SidebarContent,
     SidebarFooter,
     SidebarGroup,
     SidebarGroupContent,
     SidebarGroupLabel,
     SidebarMenuButton,
     SidebarMenuItem,
} from "@/components/ui/sidebar"
import { sidebarItems } from "@/data/sidebar-menu"
import { NavLink } from "react-router-dom"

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
                              {sidebarItems.map((item) => (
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
