import { createFileRoute } from "@tanstack/react-router";
import { useForm } from "@tanstack/react-form";
import { useState } from "react";
import { Button } from "../../components/ui/button";
import { enabled, fields, send } from "../../server/api";
import { email, name } from "../../data/profile";
import { seo } from "../../data/seo";
export const Route = createFileRoute("/contact")({
  loader: () => enabled(),
  component: Contact,
  head: () =>
    seo(
      "/contact",
      "Contact",
      `Contact ${name} about remote React and frontend engineering opportunities.`,
    ),
});
function Contact() {
  const configured = Route.useLoaderData();
  const [status, set] = useState(""),
    [copy, copied] = useState("Copy email");
  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
      website: "",
    },
    onSubmit: async ({ value }) => {
      if (!configured) {
        window.location.href =
          "mailto:" +
          email +
          "?subject=" +
          encodeURIComponent(value.subject) +
          "&body=" +
          encodeURIComponent(
            value.message + "\n\n" + value.name + " <" + value.email + ">",
          );
        return;
      }
      try {
        if (await send({ data: value })) {
          set("Message accepted by the email provider.");
          form.reset();
          return;
        }
      } catch {
        /* Keep the draft for retry. */
      }
      set("Could not send. Try again later or email me directly.");
    },
  });
  return (
    <div className="wrap page prose">
      <small>Open to remote opportunities</small>
      <h1>Contact</h1>
      <div className="actions my-7">
        <a className="accent" href={"mailto:" + email}>
          {email}
        </a>
        <Button
          variant="outline"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(email);
              copied("Copied");
            } catch {
              copied("Select the address to copy");
            }
          }}
        >
          {copy}
        </Button>
      </div>
      {!configured && (
        <p>This form opens a draft in your email app. Send it from there.</p>
      )}
      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          if (!form.state.values.website) void form.handleSubmit();
        }}
      >
        <form.Field name="website">
          {(f) => (
            <input
              hidden
              style={{ display: "none" }}
              aria-label="Leave blank"
              autoComplete="off"
              value={f.state.value}
              onChange={(e) => f.handleChange(e.target.value)}
            />
          )}
        </form.Field>
        {(["name", "email", "subject", "message"] as const).map((key) => (
          <form.Field
            name={key}
            key={key}
            validators={{ onSubmit: fields[key], onBlur: fields[key] }}
          >
            {(f) => {
              const Input = key === "message" ? "textarea" : "input";
              return (
                <div>
                  <label htmlFor={key}>
                    {key[0].toUpperCase() + key.slice(1)}
                  </label>
                  <Input
                    id={key}
                    required
                    rows={6}
                    type={key === "email" ? "email" : "text"}
                    value={f.state.value}
                    aria-invalid={!f.state.meta.isValid}
                    aria-describedby={key + "-error"}
                    onChange={(e) => f.handleChange(e.target.value)}
                    onBlur={f.handleBlur}
                  />
                  <div role="alert" id={key + "-error"} className="accent mb-3">
                    {f.state.meta.errors[0]?.message}
                  </div>
                </div>
              );
            }}
          </form.Field>
        ))}
        <form.Subscribe selector={(s) => s.isSubmitting}>
          {(busy) => (
            <Button type="submit" loading={busy}>
              {busy
                ? "Sending…"
                : configured
                  ? "Send message"
                  : "Open email draft"}
            </Button>
          )}
        </form.Subscribe>
        <p role="status">{status}</p>
      </form>
    </div>
  );
}
