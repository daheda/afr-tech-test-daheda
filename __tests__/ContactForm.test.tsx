import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { ContactForm } from "@/components/ContactForm";

let push: ReturnType<typeof vi.fn>;
let back: ReturnType<typeof vi.fn>;

vi.mock("next/navigation", () => {
  const router = {
    push: vi.fn(),
    back: vi.fn(),
  };

  return {
    useRouter: () => router,
    router,
  };
});

describe("ContactForm", () => {
  beforeEach(async () => {
    const nav = await vi.importMock("next/navigation");
    const router = nav.router;
    push = router.push;
    back = router.back;
    push.mockReset();
    back.mockReset();
  });

  it("renders form fields and submit button for create mode", () => {
    render(<ContactForm mode="create" onSubmit={vi.fn()} />);

    expect(screen.getByLabelText(/first name/i)).toBeDefined();
    expect(screen.getByLabelText(/last name/i)).toBeDefined();
    expect(screen.getByLabelText(/email address/i)).toBeDefined();
    expect(screen.getByLabelText(/phone number/i)).toBeDefined();
    expect(screen.getByRole("button", { name: /create contact/i })).toBeDefined();
    expect(screen.getByRole("button", { name: /cancel/i })).toBeDefined();
  });

  it("shows validation errors when required fields are missing", async () => {
    const onSubmit = vi.fn(async () => ({ success: true }));
    render(<ContactForm mode="create" onSubmit={onSubmit} />);

    fireEvent.click(screen.getByRole("button", { name: /create contact/i }));

    await waitFor(() => {
      expect(screen.getByText(/first name is required/i)).toBeDefined();
      expect(screen.getByText(/last name is required/i)).toBeDefined();
      expect(screen.getByText(/email address is required/i)).toBeDefined();
    });
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("submits valid data and navigates to contacts on success", async () => {
    const onSubmit = vi.fn(async () => ({ success: true }));
    render(<ContactForm mode="create" onSubmit={onSubmit} />);

    fireEvent.change(screen.getByLabelText(/first name/i), { target: { value: "Alice" } });
    fireEvent.change(screen.getByLabelText(/last name/i), { target: { value: "Martin" } });
    fireEvent.change(screen.getByLabelText(/email address/i), { target: { value: "alice@example.com" } });
    fireEvent.change(screen.getByLabelText(/phone number/i), { target: { value: "+1-514-555-0101" } });

    fireEvent.click(screen.getByRole("button", { name: /create contact/i }));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({
        firstName: "Alice",
        lastName: "Martin",
        email: "alice@example.com",
        phone: "+1-514-555-0101",
      });
      expect(push).toHaveBeenCalledWith("/contacts");
    });
  });

  it("displays server error when submission fails", async () => {
    const onSubmit = vi.fn(async () => ({ success: false, error: "save failed" }));
    render(<ContactForm mode="create" onSubmit={onSubmit} />);

    fireEvent.change(screen.getByLabelText(/first name/i), { target: { value: "Alice" } });
    fireEvent.change(screen.getByLabelText(/last name/i), { target: { value: "Martin" } });
    fireEvent.change(screen.getByLabelText(/email address/i), { target: { value: "alice@example.com" } });

    fireEvent.click(screen.getByRole("button", { name: /create contact/i }));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalled();
      expect(screen.getByText(/save failed/i)).toBeDefined();
    });
  });

  it("calls router.back() when cancel is clicked", () => {
    render(<ContactForm mode="create" onSubmit={vi.fn()} />);
    fireEvent.click(screen.getByRole("button", { name: /cancel/i }));
    expect(back).toHaveBeenCalled();
  });
});
