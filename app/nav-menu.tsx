"use client";

import { MenuIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { lazy, Suspense, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

const MenuList = [
	{
		name: "Main",
		href: "/main",
	},
	{
		name: "Quick",
		href: "/main/quick",
	},
	{
		name: "Trash",
		href: "/main/trash",
	},
	{
		name: "Bookmark",
		href: "/main/bookmarks",
	},
	{
		name: "Setting",
		href: "/main/setting",
	},
];

export const NavMenu = () => {
	const pathname = usePathname() ?? "/";

	function isActive(href: string) {
		return pathname === href || (href !== "/main" && pathname.startsWith(`${href}/`));
	}

	const activeMenu = MenuList.find((item) => isActive(item.href));

	return (
		<>
			<h3 className="block md:hidden">{activeMenu?.name ?? "Main"}</h3>
			<nav aria-label="Main navigation" className="hidden w-fit md:flex">
				<ul className="flex list-none items-center justify-center space-x-1">
					{MenuList.map((item) => (
						<li key={item.href}>
							<Button asChild variant={isActive(item.href) ? "secondary" : "ghost"}>
								<Link aria-current={isActive(item.href) ? "page" : undefined} href={item.href}>
									{item.name}
								</Link>
							</Button>
						</li>
					))}
				</ul>
			</nav>
		</>
	);
};

const MobileDrawer = lazy(() => import("./mobile-drawer"));

export const MainDrawer = () => {
	const [mobile, setMobile] = useState(false);
	useEffect(() => {
		const query = window.matchMedia("(width < 48rem)");
		const update = () => setMobile(query.matches);
		update();
		query.addEventListener("change", update);
		return () => query.removeEventListener("change", update);
	}, []);
	const placeholder = <MenuIcon aria-hidden="true" className="md:hidden" />;
	if (!mobile) return placeholder;
	return (
		<Suspense fallback={placeholder}>
			<MobileDrawer items={MenuList} />
		</Suspense>
	);
};
