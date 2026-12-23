// Cloudflare Pages Function — Facebook OAuth callback.
// Serves /facebook-callback. Renders code/state (or error) in served HTML.
// No client-side JS, no external assets, no links. All query values HTML-escaped.

function esc(value) {
  if (value === null || value === undefined) return "";
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const COMMON_HEADERS = {
  "Content-Type": "text/html; charset=utf-8",
  "Cache-Control": "no-store",
  "X-Robots-Tag": "noindex, nofollow",
  "Referrer-Policy": "no-referrer",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "SAMEORIGIN",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
};

export async function onRequestGet(context) {
  const url = new URL(context.request.url);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const error = url.searchParams.get("error");
  const errorReason = url.searchParams.get("error_reason");
  const errorDescription = url.searchParams.get("error_description");

  const isError =
    error !== null || errorReason !== null || errorDescription !== null;

  let title;
  let bodyClass;
  let body;

  if (isError) {
    title = "Facebook authorization error";
    bodyClass = "error-state";
    body =
      '<p><strong>error:</strong> <code>' + esc(error) + "</code></p>" +
      '<p><strong>error_reason:</strong> <code>' + esc(errorReason) + "</code></p>" +
      '<p><strong>error_description:</strong> <code>' + esc(errorDescription) + "</code></p>";
  } else {
    title = "Facebook authorization received";
    bodyClass = "ok-state";
    body =
      '<p><strong>code:</strong> <code>' + esc(code) + "</code></p>" +
      '<p><strong>state:</strong> <code>' + esc(state) + "</code></p>";
  }

  const html =
    "<!doctype html>\n" +
    '<html lang="en">\n' +
    "<head>\n" +
    '  <meta charset="utf-8">\n' +
    '  <meta name="robots" content="noindex, nofollow">\n' +
    "  <title>" + title + "</title>\n" +
    "</head>\n" +
    '<body class="' + bodyClass + '">\n' +
    "  <h1>" + title + "</h1>\n" +
    "  " + body + "\n" +
    "</body>\n" +
    "</html>\n";

  return new Response(html, { headers: COMMON_HEADERS });
}
