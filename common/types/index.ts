import React from "react"
import { sidebarType } from "../enums"

export type SideBarContentType = {
    id: string,
    title: string,
    type: sidebarType.LINK,
    path: string
    Icon: React.ReactElement,
    children?: SideBarContentType[]
} | {
    id: string,
    title: string,
    type: sidebarType.FUNCTION,
    operation: string,
    Icon: React.ReactElement,
    children?: SideBarContentType[]
}

export type IconProps = {
  className: string,
  size?: number;
  color?: string;
};