import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar'
import { Outlet } from 'react-router-dom'
import AdminSidebar from './admin-sidebar'

export default function AdminMainLayout() {
     return (
          <SidebarProvider>
               <AdminSidebar />
               <main className='w-full'>
                    <section className='p-2 flex items-center justify-between w-full'>
                         <div className='flex items-center gap-2'>
                              <SidebarTrigger />
                         </div>
                    </section>
                    <div className='p-2'>
                         <Outlet />
                    </div>
               </main>
          </SidebarProvider>
     )
}

