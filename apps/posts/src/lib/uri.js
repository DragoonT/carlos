import { currentRoute } from "@lightstart/app/web";

/** The current app path and query, as the shared views read their `uri` prop. */
export const routeUri = () => {
  const route = currentRoute.value;
  if (route === null) return "";
  const query = new URLSearchParams(route.query).toString();
  return query === "" ? route.path : `${route.path}?${query}`;
};
