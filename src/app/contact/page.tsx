import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact | SoftCheck",
  description:
    "Send the SoftCheck team a question or some feedback using the contact form.",
};

export default function ContactPage() {
  return (
    <main className="flex flex-1 flex-col">
      <section className="border-b border-border bg-surface">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <h1 className="text-3xl font-bold tracking-tight text-text sm:text-4xl">
            Contact us
          </h1>
          <p className="mt-3 max-w-2xl text-base text-muted">
            Questions or feedback about SoftCheck? Fill in the form below and
            tell us what you think.
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="max-w-2xl rounded-2xl border border-border bg-background p-4 sm:p-6">
          <p className="mb-5 text-sm leading-6 text-muted">
            Note: this is a demo form. Submitting it does not actually send a
            message anywhere.
          </p>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
