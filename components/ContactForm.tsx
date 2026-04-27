"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { validateContact, type ValidationErrors, type ContactInput } from "@/store/contacts";

interface ContactFormProps {
  mode: "create" | "edit";
  initialValues?: Partial<ContactInput>;
  contactId?: string;
  onSubmit: (data: ContactInput) => Promise<{ success: boolean; error?: string }>;
}

export function ContactForm({ mode, initialValues = {}, onSubmit }: ContactFormProps) {
  const router = useRouter();
  const [values, setValues] = useState<Partial<ContactInput>>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    ...initialValues,
  });
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const handleChange = (field: keyof ContactInput) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setValues((prev) => ({ ...prev, [field]: val }));
    // Clear error on change
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateContact(values);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setSubmitting(true);
    setServerError(null);
    const result = await onSubmit(values as ContactInput);
    setSubmitting(false);
    if (!result.success) {
      setServerError(result.error || "An unexpected error occurred.");
    } else {
      router.push("/contacts");
    }
  };

  const fields = [
    { key: "firstName" as const, label: "First Name", type: "text", placeholder: "e.g. Alice", required: true, icon: "ri-user-line" },
    { key: "lastName" as const, label: "Last Name", type: "text", placeholder: "e.g. Martin", required: true, icon: "ri-user-line" },
    { key: "email" as const, label: "Email Address", type: "email", placeholder: "e.g. alice@example.com", required: true, icon: "ri-mail-line" },
    { key: "phone" as const, label: "Phone Number", type: "tel", placeholder: "e.g. +1-514-555-0101", required: false, icon: "ri-phone-line" },
  ];

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {serverError && (
        <div className="flex items-center gap-2 p-3 rounded-lg bg-destructive/10 text-destructive text-sm">
          <i className="ri-error-warning-line text-base" />
          {serverError}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {fields.map(({ key, label, type, placeholder, required, icon }) => (
          <div key={key} className="space-y-1.5">
            <Label htmlFor={key} className="flex items-center gap-1.5">
              <i className={cn(icon, "text-muted-foreground text-sm")} />
              {label}
              {required && <span className="text-destructive">*</span>}
            </Label>
            <Input
              id={key}
              type={type}
              placeholder={placeholder}
              value={values[key] ?? ""}
              onChange={handleChange(key)}
              aria-invalid={!!errors[key]}
              className={cn(errors[key] && "border-destructive focus-visible:ring-destructive")}
            />
            {errors[key] && (
              <p className="text-xs text-destructive flex items-center gap-1 mt-1">
                <i className="ri-error-warning-fill" />
                {errors[key]}
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="flex items-center gap-3 pt-2">
        <Button type="submit" disabled={submitting} className="min-w-[120px]">
          {submitting ? (
            <>
              <i className="ri-loader-4-line animate-spin" />
              Saving…
            </>
          ) : (
            <>
              <i className={mode === "create" ? "ri-user-add-line" : "ri-save-line"} />
              {mode === "create" ? "Create Contact" : "Save Changes"}
            </>
          )}
        </Button>
        <Button type="button" variant="outline" onClick={() => router.back()}>
          <i className="ri-arrow-left-line" />
          Cancel
        </Button>
      </div>
    </form>
  );
}
