import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Navbar } from "@/components/Navbar";

vi.mock("next/link", () => ({
  __esModule: true,
  default: ({ href, children, ...props }: any) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

let usePathname: ReturnType<typeof vi.fn>;
vi.mock("next/navigation", () => {
  const usePathname = vi.fn();
  return { usePathname };
});

describe("Navbar", () => {
  beforeEach(async () => {
    const nav = await vi.importMock("next/navigation");
    usePathname = nav.usePathname;
  });

  it("renders navigation links and brand", () => {
    usePathname.mockReturnValue("/contacts");

    render(<Navbar />);

    expect(screen.getByText("ContactHub")).toBeDefined();
    expect(screen.getByRole("link", { name: /contacts/i }).getAttribute("href")).toBe("/contacts");
    expect(screen.getByRole("link", { name: /home/i }).getAttribute("href")).toBe("/");
    expect(screen.getByRole("button", { name: /toggle menu/i })).toBeDefined();
  });


  it("highlights the active link based on pathname", () => {
    usePathname.mockReturnValue("/contacts/search");

    render(<Navbar />);

    const searchLink = screen.getByRole("link", { name: /search/i });
    expect(searchLink.className).toContain("text-primary");
  });
});
