import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar'
import AppSidebar from './app-sidebar'
import { Outlet } from 'react-router-dom'

export default function MainLayout() {
     return (
          <SidebarProvider>

               <AppSidebar />
               <main className='w-full'>
                    <section className='p-2 flex items-center justify-between border-b w-full'>
                         <div className='flex items-center gap-2'>
                              <SidebarTrigger />
                         </div>
                         <div></div>
                    </section>
                    <Outlet />
               </main>
          </SidebarProvider>
     )
}

