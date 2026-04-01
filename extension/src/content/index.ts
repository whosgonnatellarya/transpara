import { extractProductInfo } from "./extract";

const payload = extractProductInfo(document);

chrome.runtime.sendMessage({
  type: "TRANSPARA_ANALYZE",
  payload,
});
