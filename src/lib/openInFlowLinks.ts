/** Where the Flow browser extension is downloaded. */
export const EXTENSION_RELEASES_URL = "https://primemonir.netlify.app";

/**
 * A bookmark that sends the page it is clicked on to Flow, for Safari and other browsers
 * the extension doesn't run in. Flow decides what the page is, and ignores anything not YouTube.
 */
export const OPEN_IN_FLOW_BOOKMARKLET =
  "javascript:location.href='primetube://open?url='+encodeURIComponent(location.href)";
