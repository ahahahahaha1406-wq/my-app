import "./globals.css";
import Header from "./components/Header";


export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col">
         <Header title=""/>
        {children}
      </body>
    </html>
  );
}