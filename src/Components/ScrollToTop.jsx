import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const skipScroll = sessionStorage.getItem("skipScrollToTop");

    if (skipScroll === "true") {
      sessionStorage.removeItem("skipScrollToTop"); // Reset after use
      return;
    }

    // Force scroll reset with a delay to ensure it takes effect
    setTimeout(() => {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }, 50);
  }, [pathname]);

  return null;
};

export default ScrollToTop;
