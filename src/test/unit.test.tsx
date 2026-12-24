import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ContactForm, validateContactForm } from "@/components/ContactForm";
import { ScheduleFilter } from "@/components/ScheduleFilter";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Navbar } from "@/components/Navbar";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

describe("validateContactForm", () => {
  it("rejects empty fields", () => {
    const errors = validateContactForm({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
    expect(errors.name).toBeDefined();
    expect(errors.email).toBeDefined();
    expect(errors.phone).toBeDefined();
    expect(errors.subject).toBeDefined();
    expect(errors.message).toBeDefined();
  });

  it("rejects invalid email and phone", () => {
    const errors = validateContactForm({
      name: "Alex Rivera",
      email: "invalid-email",
      phone: "123",
      subject: "Membership",
      message: "Looking for quarterly plan details.",
    });
    expect(errors.email).toBeDefined();
    expect(errors.phone).toBeDefined();
    expect(errors.name).toBeUndefined();
  });

  it("accepts valid form input", () => {
    const errors = validateContactForm({
      name: "Alex Rivera",
      email: "alex@example.com",
      phone: "+1 555 234 5678",
      subject: "Membership Enquiry",
      message: "I would like to book a studio tour this week.",
    });
    expect(Object.keys(errors)).toHaveLength(0);
  });
});

describe("ContactForm component", () => {
  it("shows validation errors on empty submit and succeeds on valid submit", () => {
    render(<ContactForm />);
    fireEvent.click(screen.getByRole("button", { name: /submit enquiry/i }));
    expect(screen.getAllByRole("alert").length).toBeGreaterThanOrEqual(4);

    fireEvent.change(screen.getByLabelText(/full name/i), { target: { value: "Alex Rivera" } });
    fireEvent.change(screen.getByLabelText(/email address/i), { target: { value: "alex@example.com" } });
    fireEvent.change(screen.getByLabelText(/phone number/i), { target: { value: "+1 555 234 5678" } });
    fireEvent.change(screen.getByLabelText(/subject/i), { target: { value: "Studio Tour" } });
    fireEvent.change(screen.getByLabelText(/message/i), {
      target: { value: "I would like to tour the Downtown studio." },
    });

    fireEvent.click(screen.getByRole("button", { name: /submit enquiry/i }));
    expect(screen.getByTestId("contact-success")).toBeInTheDocument();
  });
});

describe("ScheduleFilter component", () => {
  it("filters classes by category", () => {
    render(<ScheduleFilter />);
    const allItems = screen.getAllByTestId("schedule-item");
    expect(allItems.length).toBeGreaterThan(5);

    fireEvent.click(screen.getByTestId("filter-yoga"));
    const yogaItems = screen.getAllByTestId("schedule-item");
    expect(yogaItems.length).toBeLessThan(allItems.length);
    expect(yogaItems.length).toBeGreaterThan(0);
  });
});

describe("ThemeProvider & ThemeToggle", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove("dark");
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    });
  });

  it("toggles dark mode and persists to localStorage", () => {
    render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>
    );
    const btn = screen.getByTestId("theme-toggle");
    fireEvent.click(btn);
    expect(localStorage.getItem("fitcore-theme")).toBe("dark");
    expect(document.documentElement.classList.contains("dark")).toBe(true);

    fireEvent.click(btn);
    expect(localStorage.getItem("fitcore-theme")).toBe("light");
    expect(document.documentElement.classList.contains("dark")).toBe(false);
  });
});

describe("Navbar component", () => {
  it("toggles mobile menu", () => {
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: vi.fn().mockImplementation(() => ({
        matches: false,
        media: "",
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    });
    render(
      <ThemeProvider>
        <Navbar />
      </ThemeProvider>
    );
    expect(screen.queryByTestId("mobile-menu")).not.toBeInTheDocument();
    fireEvent.click(screen.getByTestId("mobile-menu-button"));
    expect(screen.getByTestId("mobile-menu")).toBeInTheDocument();
  });
});
