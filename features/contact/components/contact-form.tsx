"use client"

import { useState } from "react"

import { services } from "@/features/services/data"

import { contactConfig } from "../data"

// FormSubmit requires the email in the endpoint to be the registered address.
const FORM_ENDPOINT = `https://formsubmit.co/${contactConfig.email}`

const inputClass =
  "w-full rounded-xl border border-border/60 bg-card/50 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary/50 focus:ring-2 focus:ring-primary/20"

const labelClass = "mb-2 block text-sm font-medium"

type Status = "idle" | "sending" | "success" | "error"

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle")

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const form = event.currentTarget
    const data = new FormData(form)

    setStatus("sending")

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      })

      if (response.ok) {
        setStatus("success")
        form.reset()
      } else {
        setStatus("error")
      }
    } catch {
      setStatus("error")
    }
  }

  return (
    <div className="rounded-3xl border border-border/60 bg-card/50 p-8 lg:p-10">
      <form onSubmit={handleSubmit} className="space-y-6">
        <input
          type="hidden"
          name="_subject"
          value="New inquiry from the CatLium website"
        />

        <input
          type="text"
          name="_honey"
          className="hidden"
          aria-hidden="true"
          tabIndex={-1}
          autoComplete="off"
        />

        <input type="hidden" name="_captcha" value="false" />

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className={labelClass}>
              Name
            </label>

            <input
              id="contact-name"
              name="name"
              type="text"
              required
              placeholder="Your name"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="contact-email" className={labelClass}>
              Email
            </label>

            <input
              id="contact-email"
              name="email"
              type="email"
              required
              placeholder="you@company.com"
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-company" className={labelClass}>
              Company (optional)
            </label>

            <input
              id="contact-company"
              name="company"
              type="text"
              placeholder="Company or organization"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="contact-service" className={labelClass}>
              What do you need help with?
            </label>

            <select
              id="contact-service"
              name="service"
              className={inputClass}
              defaultValue=""
            >
              <option value="" disabled>
                Select a service
              </option>

              {services.map((service) => (
                <option key={service.slug} value={service.title}>
                  {service.title}
                </option>
              ))}

              <option value="Not sure yet">Not sure yet</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="contact-message" className={labelClass}>
            Message
          </label>

          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            placeholder="Tell us briefly about your project or goal"
            className={inputClass}
          />
        </div>

        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex w-full items-center justify-center rounded-xl bg-primary px-6 py-4 font-medium text-primary-foreground transition-all hover:bg-primary/80 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {status === "sending" ? "Sending..." : "Send Message"}
        </button>

        <div aria-live="polite" className="min-h-6">
          {status === "success" && (
            <p className="text-sm font-medium text-emerald-400">
              Thanks — your message has been sent. We&apos;ll get back to you
              soon.
            </p>
          )}

          {status === "error" && (
            <p className="text-sm font-medium text-red-400">
              Something went wrong sending your message. Please try again or
              email us directly.
            </p>
          )}
        </div>
      </form>
    </div>
  )
}
