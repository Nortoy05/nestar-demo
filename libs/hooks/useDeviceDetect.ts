import { useEffect, useState } from "react";

export type Device = "desktop" | "mobile";

const MOBILE_QUERY = "(max-width: 768px)";

const useDeviceDetect = (): Device => {
  const [device, setDevice] = useState<Device>("desktop");

  useEffect(() => {
    const media = window.matchMedia(MOBILE_QUERY);
    const update = () => setDevice(media.matches ? "mobile" : "desktop");

    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return device;
};

export default useDeviceDetect;
