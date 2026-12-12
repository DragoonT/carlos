/**
 * @file The page rewrites the build does to `index.html`: the relative asset paths a look needs to
 * work under a folder of the shell's page, and the script that puts a tab's `?__route=` back as its
 * path.
 */

/**
 * Root-relative `href="/` and `src="/` become `./`, exactly as the old build scripts' sed did, so a
 * look's bundle works at its own origin and under a folder of the shell's page.
 * @param {string} html
 * @returns {string}
 */
export const relativeHtml = (html) => html.replace(/href="\//g, 'href="./').replace(/src="\//g, 'src="./');

/**
 * The inline script that, when `?__route=` is in the query, removes it and replaces the address
 * with the base, the route and the rest of the query (joined with `&` when the route has its own),
 * keeping the hash.
 * @param {string} base the deploy base, without a trailing slash
 * @returns {string}
 */
export const routeScript = (base) => {
  const root = base.replace(/\/+$/, "");
  return (
    "(function(){var q=new URLSearchParams(location.search);" +
    'if(!q.has("__route"))return;var r=q.get("__route")||"";q.delete("__route");' +
    "var s=q.toString();" +
    "var u=" +
    JSON.stringify(root) +
    '+(r.charAt(0)==="/"?r:"/"+r)+(s?(r.indexOf("?")<0?"?":"&")+s:"")+location.hash;' +
    'history.replaceState(history.state,"",u)})()'
  );
};

/**
 * Put the route script at the start of the page's `<head>`.
 * @param {string} html
 * @param {string} base
 * @returns {string}
 */
export const injectRoute = (html, base) => {
  const script = "<script>" + routeScript(base) + "</script>";
  if (/<head(\s[^>]*)?>/i.test(html)) return html.replace(/<head(\s[^>]*)?>/i, (tag) => tag + script);
  return script + html;
};
