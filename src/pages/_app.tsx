import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { Manrope, Space_Grotesk } from "next/font/google";
import SiteLayout from "@/components/SiteLayout";

const bodyFont = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
});

const headingFont = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className={`${bodyFont.variable} ${headingFont.variable}`}>
      <SiteLayout>
        <Component {...pageProps} />
      </SiteLayout>
    </div>
  );
}
