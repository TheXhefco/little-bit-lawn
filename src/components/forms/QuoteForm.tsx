"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Send, Loader2 } from "lucide-react";
import { SERVICES } from "@/lib/constants";
import { cn } from "@/lib/utils";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().min(10, "Enter a valid phone number"),
  email: z.string().email("Enter a valid email address"),
  services: z.array(z.string()).min(1, "Select at least one service"),
  address: z.string().min(5, "Enter your property address"),
  message: z.string().optional(),
  consent: z.boolean().refine((v) => v === true, "You must agree to be contacted"),
});

type FormData = z.infer<typeof schema>;

const inputBase =
  "w-full font-body text-charcoal text-base bg-cream border-0 border-b-2 border-line focus:border-fairway outline-none px-0 py-3 transition-colors duration-200 placeholder:text-mist/60";

const labelBase =
  "block font-body font-semibold text-forest text-sm mb-1";

export function QuoteForm({ className }: { className?: string }) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { services: [], consent: false },
  });

  const selectedServices = watch("services");

  const onSubmit = async (data: FormData) => {
    setSubmitting(true);
    // Simulate submission delay
    await new Promise((r) => setTimeout(r, 1200));
    router.push("/thank-you");
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className={cn("flex flex-col gap-7", className)}
    >
      {/* Name */}
      <div>
        <label htmlFor="name" className={labelBase}>Full Name *</label>
        <input
          id="name"
          type="text"
          autoComplete="name"
          placeholder="Bradley V. Church"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "name-error" : undefined}
          className={cn(inputBase, errors.name && "border-red-500")}
          {...register("name")}
        />
        {errors.name && (
          <p id="name-error" role="alert" className="mt-1 text-xs font-body text-red-600">
            {errors.name.message}
          </p>
        )}
      </div>

      {/* Phone + Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
        <div>
          <label htmlFor="phone" className={labelBase}>Phone *</label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            placeholder="(863) 555-0100"
            className={cn(inputBase, errors.phone && "border-red-500")}
            aria-invalid={!!errors.phone}
            {...register("phone")}
          />
          {errors.phone && (
            <p role="alert" className="mt-1 text-xs font-body text-red-600">{errors.phone.message}</p>
          )}
        </div>
        <div>
          <label htmlFor="email" className={labelBase}>Email *</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            className={cn(inputBase, errors.email && "border-red-500")}
            aria-invalid={!!errors.email}
            {...register("email")}
          />
          {errors.email && (
            <p role="alert" className="mt-1 text-xs font-body text-red-600">{errors.email.message}</p>
          )}
        </div>
      </div>

      {/* Services multi-select */}
      <fieldset>
        <legend className={cn(labelBase, "mb-3")}>
          Services needed *
        </legend>
        <div className="flex flex-wrap gap-2">
          {SERVICES.map((s) => {
            const checked = selectedServices?.includes(s.slug);
            return (
              <label
                key={s.slug}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-body font-medium cursor-pointer transition-all duration-200",
                  checked
                    ? "bg-forest text-cream border-forest"
                    : "bg-cream text-charcoal border-line hover:border-fairway hover:text-fairway"
                )}
              >
                <input
                  type="checkbox"
                  value={s.slug}
                  className="sr-only"
                  {...register("services")}
                />
                {s.name}
                {"isNew" in s && s.isNew && <span className="text-clay text-xs font-bold">New</span>}
              </label>
            );
          })}
        </div>
        {errors.services && (
          <p role="alert" className="mt-2 text-xs font-body text-red-600">{errors.services.message}</p>
        )}
      </fieldset>

      {/* Address */}
      <div>
        <label htmlFor="address" className={labelBase}>Property Address *</label>
        <input
          id="address"
          type="text"
          autoComplete="street-address"
          placeholder="123 Main St, Lake Wales, FL"
          className={cn(inputBase, errors.address && "border-red-500")}
          aria-invalid={!!errors.address}
          {...register("address")}
        />
        {errors.address && (
          <p role="alert" className="mt-1 text-xs font-body text-red-600">{errors.address.message}</p>
        )}
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className={labelBase}>Tell us more (optional)</label>
        <textarea
          id="message"
          rows={4}
          placeholder="Describe your project, any special requirements..."
          className={cn(inputBase, "resize-none")}
          {...register("message")}
        />
      </div>

      {/* Consent */}
      <div>
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            className="mt-1 w-4 h-4 accent-fairway cursor-pointer"
            aria-invalid={!!errors.consent}
            {...register("consent")}
          />
          <span className="font-body text-sm text-mist leading-relaxed">
            I agree to be contacted by A Little Bit Of Everything Lawncare LLC regarding my quote
            request. *
          </span>
        </label>
        {errors.consent && (
          <p role="alert" className="mt-1 text-xs font-body text-red-600">{errors.consent.message}</p>
        )}
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center justify-center gap-3 bg-fairway text-cream font-body font-bold text-base px-8 py-4 rounded-xl hover:bg-forest hover:-translate-y-1 transition-all duration-200 shadow-card hover:shadow-card-hover disabled:opacity-60 disabled:pointer-events-none"
      >
        {submitting ? (
          <>
            <Loader2 size={18} className="animate-spin" aria-hidden />
            Sending your request…
          </>
        ) : (
          <>
            <Send size={18} aria-hidden />
            Submit Quote Request
          </>
        )}
      </button>
    </form>
  );
}
