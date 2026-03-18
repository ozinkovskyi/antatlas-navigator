import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { trackPageView } from "@/lib/analytics";

export default function AnalyticsPageView() {
  const location = useLocation();

  useEffect(() => {
    // Track hash changes too (landing uses anchor navigation like /#pilot).
    const path = `${location.pathname || "/"}${location.search || ""}${location.hash || ""}`;
    trackPageView(path);
  }, [location.pathname, location.search, location.hash]);

  return null;
}
