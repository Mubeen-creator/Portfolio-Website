import { useWebsite } from "@/lib/public/useWebsite";
import { useState, type FormEvent, type ReactNode } from "react";
import * as Select from "@radix-ui/react-select";
import { Check, ChevronDown } from "lucide-react";
import { Button, ArrowDiagonal } from "@/components/ui/brand-button";
import {
  inquiryEndpoint,
  inquiryMailto,
  submitInquiry,
  validateInquiry,
  type Inquiry,
} from "@/lib/contact";

const services = [
  "DTC & Direct Response Ads",
  "AI UGC & Avatar Ads",
  "AI Storytelling & Commercials",
  "AI Animation",
  "AI Song Ads",
  "AI VSLs & Faceless Ads",
  "Creative Testing & Variations",
  "Long-Term Collaboration",
  "Other",
];
const budgets = [
  "Under $500",
  "$500–$1,000",
  "$1,000–$2,500",
  "$2,500–$5,000",
  "$5,000+",
  "Monthly Retainer",
  "Let's Discuss",
];
const empty: Inquiry = {
  name: "",
  email: "",
  company: "",
  projectType: "",
  budget: "",
  details: "",
};

function Choice({
  id,
  value,
  placeholder,
  options,
  onChange,
}: {
  id: string;
  value: string;
  placeholder: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <Select.Root
      value={value}
      onValueChange={(v) => onChange(v === "clear" ? "" : v)}
    >
      <Select.Trigger
        id={id}
        aria-labelledby={id + "-label"}
        className="inquiry-control group flex items-center justify-between gap-2 text-left data-[placeholder]:text-foreground-2"
      >
        <span className="truncate">
          <Select.Value placeholder={placeholder} />
        </span>
        <Select.Icon asChild>
          <ChevronDown className="size-5 shrink-0 transition-transform duration-300 group-data-[state=open]:rotate-180" />
        </Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Content
          position="popper"
          sideOffset={6}
          collisionPadding={14}
          className="z-[100] max-h-[min(22rem,var(--radix-select-content-available-height))] w-[var(--radix-select-trigger-width)] overflow-hidden rounded-lg bg-card text-foreground data-[state=open]:animate-in data-[state=open]:fade-in data-[state=open]:slide-in-from-top-1"
        >
          <Select.Viewport className="p-1.5">
            {(value ? ["clear", ...options] : options).map((option) => (
              <Select.Item
                key={option}
                value={option}
                className="relative flex min-h-11 items-center rounded-md py-2 pl-3 pr-9 text-[15px] outline-none data-[highlighted]:bg-foreground/10 data-[state=checked]:text-accent-text"
              >
                <Select.ItemText>
                  {option === "clear" ? "Clear selection" : option}
                </Select.ItemText>
                <Select.ItemIndicator className="absolute right-3">
                  <Check size={16} />
                </Select.ItemIndicator>
              </Select.Item>
            ))}
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
}

export function InquiryForm() {
  const { email } = useWebsite().site;
  const [data, setData] = useState(empty);
  const [touched, setTouched] = useState<
    Partial<Record<keyof Inquiry, boolean>>
  >({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">(
    "idle",
  );
  const errors = validateInquiry(data);
  const sending = status === "sending";
  function update(key: keyof Inquiry, value: string) {
    setData((prev) => ({ ...prev, [key]: value }));
    setStatus("idle");
  }
  function props(key: keyof Inquiry) {
    const invalid = !!(touched[key] && errors[key]);
    return {
      id: key,
      name: key,
      value: data[key],
      className: "inquiry-control",
      "aria-invalid": invalid,
      "aria-describedby": invalid ? key + "-error" : undefined,
      onBlur: () => setTouched((prev) => ({ ...prev, [key]: true })),
      onChange: (event: FormEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        update(key, event.currentTarget.value),
    };
  }
  function field(key: keyof Inquiry, label: string, control: ReactNode) {
    return (
      <div
        className={
          "min-w-0 " +
          (key === "budget" || key === "details" ? "sm:col-span-2" : "")
        }
      >
        <label
          id={key + "-label"}
          htmlFor={key}
          className="block text-[15px] font-medium"
        >
          {label}
        </label>
        <div className="inquiry-line">{control}</div>
        {touched[key] && errors[key] && (
          <p
            id={key + "-error"}
            role="alert"
            className="mt-2 text-sm text-accent-text"
          >
            {errors[key]}
          </p>
        )}
      </div>
    );
  }
  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    setTouched({ name: true, email: true, company: true, details: true });
    const first = Object.keys(errors)[0];
    if (first) {
      event.currentTarget.querySelector<HTMLElement>("#" + first)?.focus();
      return;
    }
    if (!inquiryEndpoint) return;
    setStatus("sending");
    try {
      await submitInquiry(data);
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }
  return (
    <form
      noValidate
      method="post"
      aria-label="Project inquiry"
      onSubmit={send}
      className="min-w-0"
    >
      {!inquiryEndpoint && (
        <p
          id="delivery-note"
          className="mb-8 text-[15px] leading-relaxed text-foreground-2"
        >
          <strong className="font-medium text-foreground">
            Online submission is unavailable.
          </strong>{" "}
          {email
            ? "Use the email option below to open a draft with your project details."
            : "This form cannot send messages right now. Please check back later."}
        </p>
      )}
      <fieldset
        disabled={sending}
        className="grid min-w-0 gap-x-8 gap-y-8 sm:grid-cols-2 md:gap-y-9"
      >
        {field(
          "name",
          "Your Name *",
          <input
            {...props("name")}
            autoComplete="name"
            required
            type="text"
            placeholder="John Smith"
          />,
        )}
        {field(
          "email",
          "Email Address *",
          <input
            {...props("email")}
            autoComplete="email"
            required
            type="email"
            placeholder="john@company.com"
          />,
        )}
        {field(
          "company",
          "Brand or Company",
          <input
            {...props("company")}
            autoComplete="organization"
            placeholder="Your brand name"
          />,
        )}
        {field(
          "projectType",
          "Project Type",
          <Choice
            id="projectType"
            value={data.projectType}
            options={services}
            placeholder="Select a service"
            onChange={(v) => update("projectType", v)}
          />,
        )}
        {field(
          "budget",
          "Project Budget",
          <Choice
            id="budget"
            value={data.budget}
            options={budgets}
            placeholder="Select a budget range"
            onChange={(v) => update("budget", v)}
          />,
        )}
        {field(
          "details",
          "Project Details *",
          <textarea
            {...props("details")}
            required
            rows={4}
            placeholder="Tell me about your product, creative direction, deliverables and timeline."
            onInput={(event) => {
              const el = event.currentTarget;
              el.style.height = "auto";
              el.style.height = el.scrollHeight + "px";
            }}
          />,
        )}
      </fieldset>
      <div className="mt-9 flex flex-wrap items-center gap-6">
        <Button
          type="submit"
          size="lg"
          loading={sending}
          disabled={!inquiryEndpoint || status === "sent"}
          aria-describedby={!inquiryEndpoint ? "delivery-note" : undefined}
          className="h-14 rounded-full px-8 disabled:opacity-75"
        >
          {sending
            ? "Sending…"
            : status === "sent"
              ? "Message Sent"
              : "Send Message"}{" "}
          <ArrowDiagonal />
        </Button>
        {email && (
          <a
            className="inline-flex items-center gap-2 hover:text-accent-text"
            href={inquiryMailto(data, email)}
          >
            Open in email app <ArrowDiagonal />
          </a>
        )}
      </div>
      <p role="status" className="mt-4 text-sm">
        {status === "failed"
          ? "Delivery could not be confirmed. Your details are still here. Please try again."
          : status === "sent"
            ? "Thank you. Your message was sent."
            : ""}
      </p>
    </form>
  );
}
