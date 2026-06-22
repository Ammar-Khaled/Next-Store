import "bootstrap/dist/css/bootstrap.min.css";
import "@/styles/globals.css";
import "react-toastify/dist/ReactToastify.css";
import { useEffect } from "react";
import { useRouter } from "next/router";
import Navbar from "@/components/Navbar";
import { SessionProvider } from "next-auth/react";
import { ToastContainer } from "react-toastify";

export default function App({ Component, pageProps: { session, ...pageProps } }) {
  const router = useRouter();

  useEffect(() => {
    import("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);

  return (
    <SessionProvider session={session}>
      {!(router.pathname === "/404") && <Navbar />}
      <Component {...pageProps} />
      <ToastContainer position="bottom-right" theme="colored" autoClose={10000} />
    </SessionProvider>
  );
}
