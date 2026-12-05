import { Bricolage_Grotesque, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AppToaster from "./components/AppToaster";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

export const metadata = {
  title: "SkillSwap Live",
  description: "Create, join, and track community service events near you.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-theme="skillswap-light"
      suppressHydrationWarning
      className={`${bricolage.variable} ${jakarta.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("theme");if(t){document.documentElement.setAttribute("data-theme",t)}else if(window.matchMedia("(prefers-color-scheme: dark)").matches){document.documentElement.setAttribute("data-theme","skillswap-dark")}}catch(e){}`,
          }}
        />
      </head>
      <body className="font-sans antialiased bg-base-100 text-base-content min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
        <AppToaster />
      </body>
    </html>
  );
}