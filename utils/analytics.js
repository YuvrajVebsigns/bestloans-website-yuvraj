import ReactGA from "react-ga4";

const GA_MEASUREMENT_ID = "G-WXBVKPJ90B"; // Your GA4 Tracking ID

export const initGA = () => {
  ReactGA.initialize(GA_MEASUREMENT_ID);
};

export const logPageView = () => {
  ReactGA.send({ hitType: "pageview", page: window.location.pathname });
};
