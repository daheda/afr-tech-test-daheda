import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

describe("UI components", () => {
  it("renders the Button and responds to clicks", () => {
    const onClick = vi.fn();

    render(<Button onClick={onClick}>Save</Button>);

    const button = screen.getByRole("button", { name: /save/i });
    expect(button).toBeDefined();

    fireEvent.click(button);
    expect(onClick).toHaveBeenCalled();
  });

  it("renders the Button as a child link when asChild is used", () => {
    render(
      <Button asChild>
        <a href="/test">Link</a>
      </Button>
    );

    const link = screen.getByRole("link", { name: /link/i });
    expect(link.getAttribute("href")).toBe("/test");
  });

  it("renders Input with a placeholder and value", () => {
    render(<Input placeholder="Type here" value="hello" readOnly />);

    const input = screen.getByPlaceholderText(/type here/i) as HTMLInputElement;
    expect(input.value).toBe("hello");
    expect(input.getAttribute("readonly")).not.toBeNull();
  });

  it("renders Label and associates it with the input", () => {
    render(
      <>
        <Label htmlFor="phone">Phone</Label>
        <Input id="phone" placeholder="Phone" />
      </>
    );

    const label = screen.getByText(/phone/i);
    expect(label.getAttribute("for")).toBe("phone");
    expect(screen.getByPlaceholderText(/phone/i)).toBeDefined();
  });

  it("renders Card sections and content", () => {
    render(
      <Card>
        <CardHeader>
          <CardTitle>Title</CardTitle>
          <CardDescription>Description</CardDescription>
        </CardHeader>
        <CardContent>Content goes here</CardContent>
        <CardFooter>Footer</CardFooter>
      </Card>
    );

    expect(screen.getByText(/title/i)).toBeDefined();
    expect(screen.getByText(/description/i)).toBeDefined();
    expect(screen.getByText(/content goes here/i)).toBeDefined();
    expect(screen.getByText(/footer/i)).toBeDefined();
  });

  it("renders Badge variants correctly", () => {
    render(
      <>
        <Badge>Default</Badge>
        <Badge variant="destructive">Danger</Badge>
        <Badge variant="outline">Outline</Badge>
      </>
    );

    expect(screen.getByText(/default/i)).toBeDefined();
    expect(screen.getByText(/danger/i)).toBeDefined();
    expect(screen.getByText(/outline/i)).toBeDefined();
  });
});
