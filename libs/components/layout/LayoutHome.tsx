import { Stack } from "@mui/material";
import Head from "next/head";
import Top from "@/libs/components/Top";
import Footer from "../Footer";
import HeaderFilter from "@/libs/components/homepage/HeaderFilter";
import useDeviceDetect from "@/libs/hooks/useDeviceDetect";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const withLayoutMain = (Component: any) => {
  return (props: any) => {
    const device = useDeviceDetect();

    return (
      <>
        <Head>
          <title>Nestar</title>
        </Head>
        <Stack id={device === "mobile" ? "mobile-wrap" : "pc-wrap"}>
          <Stack id={"top"}>
            <Top />
          </Stack>
          <Stack className={"header-main"}>
            <Stack className={"container"}>
              {device === "desktop" && <HeaderFilter />}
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

export default withLayoutMain;
