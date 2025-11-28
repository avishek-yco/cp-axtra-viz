import Image from "next/image"
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

export function AppSidebar() {
  const menuItems = [
    { title: "Flash Sales", url: "#" },
    { title: "Analytics", url: "#" },
    { title: "Settings", url: "#" },
  ]

  return (
    <Sidebar variant="floating" className="p-4">
      <SidebarHeader className="p-4">
        <SidebarMenu>
          <SidebarMenuItem className="self-center">
            <Image
              src={"flash-sale.svg"}
              alt={"Flash Sale"}
              width={141}
              height={60}
            />
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent className="px-4 mt-4">
        <SidebarMenu className="gap-3">
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                className={`py-3 leading-none ${item.title === "Flash Sales" ? "bg-sidebar-accent" : ""}`}
              >
                {item.title}
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  )
}
