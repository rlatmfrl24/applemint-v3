"use client";
import { MenuIcon } from "lucide-react";
import Link from "next/link";
import { Drawer as DrawerPrimitive } from "vaul";
import { buttonVariants } from "@/components/ui/button";
import { Drawer, DrawerClose, DrawerContent, DrawerTrigger } from "@/components/ui/drawer";

export default function MobileDrawer({ items }: { items: { name: string; href: string }[] }) {
	return (
		<Drawer setBackgroundColorOnScale={false}>
			<DrawerTrigger aria-label="메뉴 열기" className="md:hidden">
				<MenuIcon className="cursor-pointer" />
			</DrawerTrigger>
			<DrawerContent aria-describedby={undefined}>
				<DrawerPrimitive.Title className="sr-only">메뉴</DrawerPrimitive.Title>
				<div className="container mx-auto flex w-full flex-col gap-2 p-4">
					{items.map((item) => (
						<DrawerClose asChild key={item.href}>
							<Link
								className={buttonVariants({ variant: "ghost", className: "text-xl" })}
								href={item.href}
							>
								{item.name}
							</Link>
						</DrawerClose>
					))}
				</div>
			</DrawerContent>
		</Drawer>
	);
}
