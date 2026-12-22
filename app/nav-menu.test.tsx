// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { MainDrawer } from "./nav-menu";

afterEach(() => {
	cleanup();
	vi.unstubAllGlobals();
});

it("모바일에서 메뉴를 열고 데스크톱으로 전환하면 닫는다", async () => {
	const query = Object.assign(new EventTarget(), { matches: false });
	vi.stubGlobal("matchMedia", () => query);
	function resize(mobile: boolean) {
		query.matches = mobile;
		act(() => {
			query.dispatchEvent(new Event("change"));
		});
	}
	render(<MainDrawer />);
	expect(screen.queryByRole("button")).toBeNull();
	resize(true);
	fireEvent.click(await screen.findByRole("button", { name: "메뉴 열기" }));
	expect(await screen.findByRole("dialog", { name: "메뉴" })).toBeTruthy();
	expect(screen.getByRole("link", { name: "Bookmark" }).getAttribute("href")).toBe(
		"/main/bookmarks"
	);
	resize(false);
	expect(screen.queryByRole("dialog")).toBeNull();
});
