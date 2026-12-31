 import { Stack } from "@mui/material";
import Head from "next/head";
import { useRouter } from "next/router";
import Top from "@/libs/components/Top";
import Footer from "../Footer";
import useDeviceDetect from "@/libs/hooks/useDeviceDetect";

const withLayoutBasic = (Component: any) => {
  return (props: any) => {
    const router = useRouter();
    const device = useDeviceDetect();
    const title = router.pathname.startsWith("/property")
      ? "Property Search"
      : "Search";

    return (
      <>
        <Head>
          <title>Nestar</title>
        </Head>
        <Stack id={device === "mobile" ? "mobile-wrap" : "pc-wrap"}>
          <Stack id={"top"}>
            <Top />
          </Stack>
          <Stack
            className={"header-basic"}
            style={{
              backgroundImage: "url(/img/banner/properties.png)",
              backgroundSize: "cover",
              boxShadow: "inset 10px 40px 150px 40px rgb(24 22 36)",
            }}
          >
            <Stack className={"container"}>
              <strong>{title}</strong>
              <span>We are glad to see you again!</span>
            </Stack>
          </Stack>

          <Stack id={"main"}>
            <Component {...props} />
          </Stack>

          <Stack id={"footer"}>
            <Footer />
          </Stack>
        </Stack>
      </>
    );
  };
};

export default withLayoutBasic;
