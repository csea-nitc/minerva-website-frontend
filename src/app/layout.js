import localFont from "next/font/local";
import "./globals.css";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";
import Sidebar from "./components/sidebar/Sidebar";

export const metadata = {
  title: "Minerva - Computer Science and Engineering Department, NIT Calicut",
  description: "Department of Computer Science and Engineering, NIT Calicut",
  verification: {
    google: "eqeOsRSLya_yP8FJ3oq0a54dQkcXCq0nAWnC7GQHA9k"
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="overflow-x-hidden ">
        <Navbar />
        <Sidebar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
