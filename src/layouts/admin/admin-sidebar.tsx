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
import { adminSidebarItems } from "@/data/sidebar-menu"
import { NavLink } from "react-router-dom"

export default function AdminSidebar() {
     return (
          <Sidebar>
               {/* <SidebarHeader className="border-b">
                    <h2 className="text-lg font-semibold tracking-tight text-center">POS System</h2>
               </SidebarHeader> */}
               <SidebarContent>
                    <SidebarGroup />
                    <SidebarGroup>
                         <SidebarGroupLabel>Menu</SidebarGroupLabel>
                         <SidebarGroupContent>
                              {adminSidebarItems.map((item) => (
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
