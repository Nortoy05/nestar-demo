import { useEffect, useState } from "react";

export type Device = "desktop" | "mobile";

const MOBILE_QUERY = "(max-width: 768px)";

/** Follows the screen width, so it also reacts to resizing and rotation. **/
const useDeviceDetect = (): Device => {
  // The server cannot know the screen, so the first render is always desktop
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
