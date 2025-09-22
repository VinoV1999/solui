"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { sidebarType } from "../../common/enums";
import { ChevronLeft } from "../../utils/Icons";
import { sidebarRoutes } from "../../utils/common";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const pathname = usePathname();

  const toggleExpand = (title: string) => {
    setExpanded((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  const onClick = (operation: string) => {
    switch (operation) {
      case "logout":
        break;
      default:
        break;
    }
  };

  return (
    <>
      <motion.div
        animate={{ width: isOpen ? 280 : 58 }}
        className="h-screen bg-[#4c1d95] text-white shadow-lg flex-col hidden md:flex"
      >
        {/* Header with App name + Toggle */}
        <div
          className={`${
            isOpen ? "p-4" : "py-4 px-2.5"
          } flex items-center justify-between`}
        >
          <AnimatePresence>
            {isOpen && (
              <motion.span
                key="wallet-button"
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: isOpen ? 0.2 : 0.5, ease: 'easeInOut' }}
                className="text-lg font-bold text-[#ddd6fe]"
                style={{ display: "inline-block", width: "100%" }}
              >
                <WalletMultiButton
                  style={{ background: "#6d28d9", width: "100%" }}
                />
              </motion.span>
            )}
          </AnimatePresence>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-lg bg-[#6d28d9] hover:bg-[#7c3aed]"
          >
            <motion.div
              animate={{ rotate: isOpen ? 0 : 180 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronLeft className="text-[#ddd6fe]" size={20} />
            </motion.div>
          </button>
        </div>

        {/* Sidebar Links */}
        <nav className="flex flex-col gap-1 px-2">
          {sidebarRoutes.map((item) => {
            const isActive =
              item.type === sidebarType.LINK && pathname === item.path;
            const hasChildren = !!item.children;

            return (
              <div key={item.title}>
                <div
                  onClick={() => (hasChildren ? toggleExpand(item.id) : null)}
                >
                  {item.type === sidebarType.LINK ? (
                    <Link href={!hasChildren ? item.path : "#"}>
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        className={`flex items-center justify-between p-2 rounded-xl cursor-pointer transition-colors 
                          ${isActive ? "bg-[#6d28d9]" : "hover:bg-[#5b21b6]"}
                          `}
                      >
                        <div className="flex items-center gap-3">
                          {item.Icon}
                          <AnimatePresence>
                            {isOpen && (
                              <motion.span
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -10 }}
                                className="whitespace-nowrap"
                              >
                                {item.title}
                              </motion.span>
                            )}
                          </AnimatePresence>
                        </div>

                        {/* Dropdown icon if children exist */}
                        {hasChildren && isOpen && (
                          <motion.div
                            animate={{ rotate: expanded[item.id] ? 90 : -90 }}
                            transition={{ duration: 0.3 }}
                          >
                            <ChevronLeft className="text-[#ddd6fe]" size={16} />
                          </motion.div>
                        )}
                      </motion.div>
                    </Link>
                  ) : (
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      onClick={() => onClick(item.operation)}
                      className={`flex items-center justify-between p-2 rounded-xl cursor-pointer transition-colors 
                          ${isActive ? "bg-[#6d28d9]" : "hover:bg-[#5b21b6]"}
                          `}
                    >
                      <div className="flex items-center gap-3">
                        {item.Icon}
                        <AnimatePresence>
                          {isOpen && (
                            <motion.span
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              exit={{ opacity: 0, x: -10 }}
                              className="whitespace-nowrap"
                            >
                              {item.title}
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Dropdown icon if children exist */}
                      {hasChildren && isOpen && (
                        <motion.div
                          animate={{ rotate: expanded[item.id] ? 90 : -90 }}
                          transition={{ duration: 0.3 }}
                        >
                          <ChevronLeft className="text-[#ddd6fe]" size={16} />
                        </motion.div>
                      )}
                    </motion.div>
                  )}
                </div>

                {/* Sub-routes (children) */}
                <AnimatePresence>
                  {item.children && expanded[item.id] && isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="ml-4 flex flex-col gap-1 mt-1 overflow-hidden"
                    >
                      {item.children.map((child) => {
                        const isChildActive =
                          child.type === sidebarType.LINK &&
                          pathname === child.path;
                        return child.type === sidebarType.LINK ? (
                          <Link href={child.path} key={child.title}>
                            <motion.div
                              whileHover={{ scale: 1.05 }}
                              className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-colors
                                ${
                                  isChildActive
                                    ? "bg-[#6d28d9]"
                                    : "hover:bg-[#5b21b6]"
                                }
                              `}
                            >
                              {child.Icon}
                              <span className="whitespace-nowrap">
                                {child.title}
                              </span>
                            </motion.div>
                          </Link>
                        ) : (
                          <motion.div
                            whileHover={{ scale: 1.05 }}
                            onClick={() => onClick(child.operation)}
                            className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-colors
                                ${
                                  isChildActive
                                    ? "bg-[#6d28d9]"
                                    : "hover:bg-[#5b21b6]"
                                }
                              `}
                          >
                            {child.Icon}
                            <span className="whitespace-nowrap">
                              {child.title}
                            </span>
                          </motion.div>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>
      </motion.div>
      <div className="flex md:hidden w-screen py-4 bg-[#4c1d95] text-white">
        <nav className="flex gap-1 px-2 justify-evenly w-screen">
          {sidebarRoutes.map((item) => {
            const isActive =
              item.type === sidebarType.LINK && pathname === item.path;
            const hasChildren = !!item.children;

            return (
              <div key={item.title}>
                <div
                  onClick={() => (hasChildren ? toggleExpand(item.id) : null)}
                >
                  {item.type === sidebarType.LINK ? (
                    <Link href={!hasChildren ? item.path : "#"}>
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        className={`flex items-center justify-between p-2 rounded-xl cursor-pointer transition-colors 
                          ${isActive ? "bg-[#6d28d9]" : "hover:bg-[#5b21b6]"}
                          `}
                      >
                        <div className="flex items-center gap-3">
                          {item.Icon}
                        </div>
                      </motion.div>
                    </Link>
                  ) : (
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      onClick={() => onClick(item.operation)}
                      className={`flex items-center justify-between p-2 rounded-xl cursor-pointer transition-colors 
                          ${isActive ? "bg-[#6d28d9]" : "hover:bg-[#5b21b6]"}
                          `}
                    >
                      <div className="flex items-center gap-3">{item.Icon}</div>
                    </motion.div>
                  )}
                </div>

                {/* Sub-routes (children) */}
                <AnimatePresence>
                  {item.children && expanded[item.id] && isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="ml-4 flex flex-col gap-1 mt-1 overflow-hidden"
                    >
                      {item.children.map((child) => {
                        const isChildActive =
                          child.type === sidebarType.LINK &&
                          pathname === child.path;
                        return child.type === sidebarType.LINK ? (
                          <Link href={child.path} key={child.title}>
                            <motion.div
                              whileHover={{ scale: 1.05 }}
                              className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-colors
                                ${
                                  isChildActive
                                    ? "bg-[#6d28d9]"
                                    : "hover:bg-[#5b21b6]"
                                }
                              `}
                            >
                              {child.Icon}
                              <span className="whitespace-nowrap">
                                {child.title}
                              </span>
                            </motion.div>
                          </Link>
                        ) : (
                          <motion.div
                            whileHover={{ scale: 1.05 }}
                            onClick={() => onClick(child.operation)}
                            className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-colors
                                ${
                                  isChildActive
                                    ? "bg-[#6d28d9]"
                                    : "hover:bg-[#5b21b6]"
                                }
                              `}
                          >
                            {child.Icon}
                            <span className="whitespace-nowrap">
                              {child.title}
                            </span>
                          </motion.div>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>
      </div>
    </>
  );
}
