"use client";

import { useTranslations } from "next-intl";
import { startTransition, useActionState, useRef, useState } from "react";
import { Button, Icon } from "@/components/ui";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { sendEnquiry } from "@/lib/enquiry/action";
import {
  type EnquiryKind,
  type EnquiryState,
  fieldsFor,
  validate,
} from "@/lib/enquiry/validate";
import { routes, socials } from "@/lib/site";

const control =
  "w-full rounded-none border border-ink/50 bg-paper px-4 py-3 text-body text-ink transition-colors hover:border-ink focus:border-navy focus:outline-2 focus:outline-offset-0 focus:outline-navy disabled:cursor-not-allowed disabled:border-ink/25 disabled:bg-transparent aria-invalid:border-ink aria-invalid:outline-1 aria-invalid:outline-offset-0 aria-invalid:outline-ink";

const linkedIn = socials.find((s) => s.icon === "linkedin")!.href;

/**
 * Enquiry form for the contact, partners and careers pages. Checks fields in
 * the browser first, then again on the server. When `open` is false (no email
 * address set up yet) it says so and can't be filled in.
 */
export function EnquiryForm({
  kind,
  topics,
  open,
}: {
  kind: EnquiryKind;
  topics: string[];
  open: boolean;
}) {
  const t = useTranslations("Form");
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<EnquiryState["errors"]>({});
  const [state, send, pending] = useActionState<EnquiryState, FormData>(
    async (previous, data) => {
      const next = await sendEnquiry(kind, previous, data).catch(
        (): EnquiryState => ({ status: "failed", errors: {} }),
      );
      setErrors(next.errors);
      return next;
    },
    { status: "idle", errors: {} },
  );
  const hasErrors = Object.keys(errors).length > 0;

  if (state.status === "sent") {
    return (
      <p
        role="status"
        className="border-t-2 border-gold pt-6 font-display text-display-md text-balance"
      >
        {t("sent")}
      </p>
    );
  }

  return (
    <form
      ref={form}
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        if (pending) return;
        const data = new FormData(e.currentTarget);
        const found = validate(kind, data);
        setErrors(found);
        const first = Object.keys(found)[0];
        if (first) {
          form.current
            ?.querySelector<HTMLElement>(`[name="${first}"]`)
            ?.focus();
          return;
        }
        startTransition(() => send(data));
      }}
    >
      {!open && (
        <p className="mb-8 border-s-2 border-gold bg-sand px-5 py-4 text-body">
          {t.rich("closed", {
            link: (chunks) => (
              <a
                href={linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4"
              >
                {chunks}
              </a>
            ),
          })}
        </p>
      )}
      <fieldset
        disabled={!open}
        className="grid gap-x-5 gap-y-6 md:grid-cols-2"
      >
        {fieldsFor[kind].map((f) => {
          const id = `${kind}-${f.name}`;
          const error = errors[f.name];
          const shared = {
            id,
            name: f.name,
            required: !f.optional,
            "aria-invalid": error ? true : undefined,
            "aria-describedby": error ? `${id}-error` : undefined,
          };
          return (
            <div
              key={f.name}
              className={cn(
                (f.type === "textarea" ||
                  f.type === "file" ||
                  (f.type === "select" && kind !== "careers")) &&
                  "md:col-span-2",
              )}
            >
              <label htmlFor={id} className="mb-2 block text-small font-medium">
                {t(
                  kind === "careers" && f.name === "topic"
                    ? "industry"
                    : f.name,
                )}
                {f.optional && (
                  <span className="font-normal opacity-70">
                    {" "}
                    ({t("optional")})
                  </span>
                )}
              </label>
              {f.type === "textarea" ? (
                <textarea
                  {...shared}
                  rows={5}
                  className={cn(control, "resize-y")}
                />
              ) : f.type === "select" ? (
                <span className="relative block">
                  <select
                    {...shared}
                    defaultValue=""
                    className={cn(control, "appearance-none pe-12")}
                  >
                    <option value="" disabled>
                      {t("choose")}
                    </option>
                    {topics.map((topic) => (
                      <option key={topic}>{topic}</option>
                    ))}
                  </select>
                  <Icon
                    name="chevron-down"
                    className="pointer-events-none absolute end-4 top-1/2 size-4 -translate-y-1/2"
                  />
                </span>
              ) : f.type === "file" ? (
                <input
                  {...shared}
                  type="file"
                  accept="application/pdf,.pdf"
                  className={cn(
                    control,
                    "file:me-4 file:cursor-pointer file:border-0 file:bg-navy file:px-4 file:py-1.5 file:text-small file:text-paper disabled:file:bg-ink/40",
                  )}
                />
              ) : (
                <input
                  {...shared}
                  type={f.type ?? "text"}
                  autoComplete={f.autoComplete}
                  className={control}
                />
              )}
              {error && (
                <p id={`${id}-error`} className="mt-2 text-small font-medium">
                  {t(`errors.${error}`)}
                </p>
              )}
            </div>
          );
        })}

        {/* Hidden from people; bots tend to fill it in. */}
        <div aria-hidden className="hidden">
          <label>
            Website
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        <div className="flex flex-wrap items-center gap-x-8 gap-y-4 md:col-span-2">
          <Button type="submit" disabled={!open || pending}>
            {pending ? t("sending") : t(kind === "careers" ? "sendCv" : "send")}
          </Button>
          <p className="max-w-[44ch] text-small opacity-80">
            {t.rich("privacy", {
              link: (chunks) => (
                <Link
                  href={routes.privacy}
                  className="underline underline-offset-4"
                >
                  {chunks}
                </Link>
              ),
            })}
          </p>
        </div>
      </fieldset>
      <p role="status" className="mt-5 min-h-6 text-small font-medium">
        {hasErrors
          ? t("errors.check")
          : state.status === "failed" && !pending
            ? t("errors.failed")
            : ""}
      </p>
    </form>
  );
}
