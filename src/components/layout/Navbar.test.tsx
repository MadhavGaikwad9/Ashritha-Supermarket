// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import Navbar from "./Navbar";

const mockUsePathname = vi.fn();

vi.mock("next/navigation", () => ({
  usePathname: () => mockUsePathname(),
}));

vi.mock("next/link", () => ({
  default: ({
    children,
    href,
    ...props
  }: {
    children: React.ReactNode;
    href: string;
    [key: string]: unknown;
  }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

describe("Navbar Component", () => {
  beforeEach(() => {
    mockUsePathname.mockReturnValue("/");
  });

  it("should render the supermarket brand", () => {
    render(<Navbar />);

    expect(screen.getByText("ASHRITHA")).toBeInTheDocument();
    expect(screen.getByText("SUPERMARKET")).toBeInTheDocument();
  });

  it("should render all desktop navigation links", () => {
    render(<Navbar />);

    const navigation = screen.getByRole("navigation", {
      name: "Main navigation",
    });

    expect(navigation).toBeInTheDocument();

    [
      "Home",
      "Departments",
      "Experience",
      "Stores",
      "About",
      "Contact",
    ].forEach((name) => {
      expect(
        screen.getAllByRole("link", { name, hidden: true }).length
      ).toBeGreaterThan(0);
    });
  });

  it("should highlight the active navigation route", () => {
    mockUsePathname.mockReturnValue("/departments");

    render(<Navbar />);

    const activeLink = screen.getByRole("link", {
      name: "Departments",
      hidden: true,
    });

    expect(activeLink).toHaveAttribute("aria-current", "page");
  });

  it("should highlight the parent link for nested routes", () => {
    mockUsePathname.mockReturnValue("/departments/produce");

    render(<Navbar />);

    expect(
      screen.getByRole("link", { name: "Departments", hidden: true }),
    ).toHaveAttribute("aria-current", "page");
    expect(
      screen.getByRole("link", { name: "Home", hidden: true }),
    ).not.toHaveAttribute("aria-current");
  });

  it("should open the mobile navigation menu", () => {
    render(<Navbar />);

    const menuButton = screen.getByRole("button", {
      name: "Open navigation menu",
    });

    fireEvent.click(menuButton);

    expect(
      screen.getByRole("navigation", {
        name: "Mobile navigation",
      })
    ).toBeInTheDocument();

    expect(menuButton).toHaveAttribute("aria-expanded", "true");
  });

  it("should close the mobile navigation menu", () => {
    render(<Navbar />);

    fireEvent.click(
      screen.getByRole("button", {
        name: "Open navigation menu",
      })
    );

    fireEvent.click(
      screen.getByRole("button", {
        name: "Close navigation menu",
      })
    );

    expect(
      screen.queryByRole("navigation", {
        name: "Mobile navigation",
      })
    ).not.toBeInTheDocument();
  });

  it("should close the mobile menu after clicking a navigation link", () => {
    render(<Navbar />);

    fireEvent.click(
      screen.getByRole("button", {
        name: "Open navigation menu",
      })
    );

    const mobileNavigation = screen.getByRole("navigation", {
      name: "Mobile navigation",
    });

 fireEvent.click(
  screen.getByRole("navigation", {
    name: "Mobile navigation",
  }).querySelector('a[href="/departments"]')!
);

    expect(mobileNavigation).not.toBeInTheDocument();
  });
});
