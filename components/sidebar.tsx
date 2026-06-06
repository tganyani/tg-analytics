"use client";
import { usePathname } from "next/navigation";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import Link from "next/link";
import { Separator } from "./ui/separator";
import { ArrowRight } from "lucide-react";

export function AppSidebar() {
  const pathname = usePathname();
  return (
    <Sidebar className="bg-gray-100">
      <SidebarHeader>
        <p className="text-sky-400 text-xl font-bold">tganyani analytics</p>
      </SidebarHeader>
      <Separator />
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Analytics </SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem
              className={`${pathname === "/" ? "text-sky-400" : ""}`}
            >
              <Link href="/">
                <SidebarMenuButton className="hover:text-sky-300 flex flex-nowrap justify-between">
                  <p>employers dashboard</p> <ArrowRight />
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
        <Separator />
        <SidebarGroup>
          <SidebarGroupLabel>Machine learning models</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem
              className={`hover:text-sky-300 ${pathname === "/ml/employer-compliance" ? "text-sky-400" : ""}`}
            >
              <Link href="/ml/employer-compliance">
                <SidebarMenuButton className="flex flex-nowrap justify-between hover:text-sky-300 ">
                  <p>employer compliance</p> <ArrowRight />
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
        <Separator />
        <SidebarGroup>
          <SidebarGroupLabel>Deeplearning models</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem
              className={`hover:text-sky-300 ${pathname === "/dpl/licenseplate-detector" ? "text-sky-400" : ""}`}
            >
              <Link href="/dpl/licenseplate-detector">
                <SidebarMenuButton className="flex flex-nowrap justify-between hover:text-sky-300 ">
                  <p>zimbabwe license plate detector model</p> <ArrowRight />
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <p className="text-xs text-gray-400">
          tganyani datascience projects 2026
        </p>
      </SidebarFooter>
    </Sidebar>
  );
}
