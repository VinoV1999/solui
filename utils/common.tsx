import { sidebarType } from "../common/enums";
import { SideBarContentType } from "../common/types";
import { AirdropIcon, CompareEffortsIcon, HomeIcon, ProgramPingIcon, SendSolIcon, TransferIcon, ViewEffortsIcon,  } from "../utils/Icons"


export const sidebarRoutes: SideBarContentType[] = [
  {
    id: "airdrop",
    type: sidebarType.LINK,
    title: "Airdrop",
    path: "/",
    Icon: <AirdropIcon className="w-6 h-auto" />
  },
  {
    id: "transaction",
    type: sidebarType.LINK,
    title: "Transaction",
    path: "/transaction",
    Icon: <SendSolIcon className="w-6 h-6" />,
  },
  {
    id: "program",
    type: sidebarType.LINK,
    title: "Program",
    path: "/program",
    Icon: <ProgramPingIcon className="w-6 h-6" />,
  },
];

export const dateTitle = (date: Date): string => {
  const isToday =
    date.getDate() === new Date().getDate() &&
    date.getMonth() === new Date().getMonth() &&
    date.getFullYear() === new Date().getFullYear();
  const isYesterday =
    date.getDate() === new Date().getDate() - 1 &&
    date.getMonth() === new Date().getMonth() &&
    date.getFullYear() === new Date().getFullYear();
  if (isToday) {
    return "Today's Effort";
  }
  if (isYesterday) {
    return "Yesterday's Effort";
  }
  return `${date.toLocaleDateString()}'s Effort`;
};


export const brandColors = [
  "#ddd6fe", // 4.
  "#d5cafe", // 5.
  "#c4b5fd", // 6.
  "#bca3fc", // 7.
  "#b191fa", // 8.
  "#a78bfa", // 9.
  "#9c7df7", // 10.
  "#8b5cf6", // 11.
  "#834af3", // 12.
  "#7c3aed", // 13.
  "#6d28d9", // 14.
  "#641fcf", // 15.
  "#5b21b6", // 16.
  "#4c1d95", // 17.
  "#3f187d", // 18.
  "#351267", // 19.
  "#2b0e50", // 20. darkest shade
];

export function formatDate(date: Date) {
  return date.toLocaleDateString("en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}
