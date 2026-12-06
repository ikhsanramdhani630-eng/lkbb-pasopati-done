import Script from "next/script";
import { PORTAL_BODY_HTML } from "@/lib/portal-markup";

export default function Home() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: PORTAL_BODY_HTML }} />
      <Script src="/portal-legacy.js" strategy="afterInteractive" />
    </>
  );
}
