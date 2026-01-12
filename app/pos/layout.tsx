"use client"

import type React from "react"

import { MenuProvider } from "@/context/menu-context"

export default function POSLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <MenuProvider>{children}</MenuProvider>
}
