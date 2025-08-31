import "./globals.css";
import Header from "@/components/header";
import Footer from "@/components/footer";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className={'content'}>
          <Header/>
          {children}
          <Footer/>
        </div>
      </body>
    </html>
  );
}
