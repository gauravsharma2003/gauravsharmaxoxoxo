import Link from "next/link";

export const Arrow = () => (
  <svg aria-hidden="true" viewBox="0 0 256 256">
    <path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z" />
  </svg>
);

// The last word and the arrow stay on one line.
export function WithArrow({ text }) {
  const cut = text.lastIndexOf(" ") + 1;
  return <>{text.slice(0, cut)}<span className="keep">{text.slice(cut)}{"\u00a0"}<Arrow /></span></>;
}

export default function Go({ href, children, download }) {
  if (href.startsWith("/") && !download) {
    return (
      <Link href={href} prefetch={false}>
        <a className="go"><Arrow />{children}</a>
      </Link>
    );
  }
  const newTab = href.startsWith("http") && { target: "_blank", rel: "noopener" };
  return (
    <a className="go" href={href} download={download} {...newTab}><Arrow />{children}</a>
  );
}
