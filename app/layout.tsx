import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "OpenFDE • Forward Deployed Engineering",
  description: "A free developer academy. Learn JavaScript, Python, AI and cloud deployment through hands-on customer projects.",
  icons: {icon:"/favicon.svg"}
};
export default function Layout({children}:{children:React.ReactNode}) {
 return <html lang="en"><head><link rel="preload" as="image" href="/assets/horizon.webp"/><link rel="stylesheet" href="/style.css?v=8"/></head><body>{children}</body></html>
}
