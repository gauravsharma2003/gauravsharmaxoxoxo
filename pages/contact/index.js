import { useEffect, useRef } from "react";
import { useForm, ValidationError } from "@formspree/react";
import SEO from "../../components/SEO";
import Mark from "../../components/Mark";
import Go, { Arrow } from "../../components/Go";
import CopyEmail from "../../components/CopyEmail";

export default function Contact() {
  const [state, handleSubmit] = useForm("mpwazwgr");
  const form = useRef(null);
  const title = useRef(null);
  const isWrong = (field) => state.errors?.getFieldErrors(field).length > 0;

  // The result gets the focus: the thank-you title, or the field to correct.
  useEffect(() => {
    if (state.succeeded) title.current.focus();
    else if (state.errors) (form.current.querySelector("[aria-invalid=true]") || form.current.querySelector("button")).focus();
  }, [state.succeeded, state.errors]);

  const submit = (event) => {
    if (state.submitting) event.preventDefault();
    else handleSubmit(event);
  };

  return (
    <main id="main" tabIndex="-1">
      <SEO
        title="Contact Gaurav Sharma | Associate Product Manager"
        desc="Say hello to Gaurav Sharma. Write to him about product roles, product work, a project, or a good song."
      />
      {state.succeeded ? (
        <section className="sec hero green" data-color="green">
          <h1 ref={title} tabIndex="-1">Got it. Thank you!</h1>
          <p>Your message is with me, and I&apos;ll write back soon.</p>
          <Go href="/">Back to the home page</Go>
        </section>
      ) : (
        <section className="sec hero pink" data-color="pink">
          <h1>Let&apos;s talk</h1>
          <p>Tell me what you&apos;re building, who you&apos;re hiring, or what you&apos;re stuck on. <Mark>There&apos;s no wrong reason to say hello.</Mark></p>
          <form ref={form} onSubmit={submit} action="https://formspree.io/f/mpwazwgr" method="POST">
            <label htmlFor="email">Your email</label>
            <input id="email" type="email" name="email" autoComplete="email" placeholder="you@example.com" spellCheck={false} required aria-invalid={isWrong("email")} aria-describedby="email-error" />
            <ValidationError prefix="Email" field="email" errors={state.errors} id="email-error" className="wrong" role="alert" />
            <label htmlFor="message">Your message</label>
            <textarea id="message" name="message" placeholder="For example: You're hired! We can pay you whatever you want." required aria-invalid={isWrong("message")} aria-describedby="message-error" />
            <ValidationError prefix="Message" field="message" errors={state.errors} id="message-error" className="wrong" role="alert" />
            <ValidationError errors={state.errors} className="wrong" role="alert" />
            <button className="go" type="submit" aria-disabled={state.submitting}>
              <Arrow />{state.submitting ? "Sending" : "Send my message"}
            </button>
          </form>
        </section>
      )}
      <section className="sec ink" data-color="ink">
        <h2>Prefer your own inbox?</h2>
        <p>Here&apos;s my address. One tap copies it.</p>
        <CopyEmail />
      </section>
    </main>
  );
}
