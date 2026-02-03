function addUdmParam(url) {
  try {
    const u = new URL(url);

    if (
      u.hostname.includes("google.") &&
      u.pathname === "/search" &&
      !u.searchParams.has("udm")
    ) {
      u.searchParams.set("udm", "14");
      return u.toString();
    }
  } catch (e) {}

  return null;
}

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (!changeInfo.url) return;

  const newUrl = addUdmParam(changeInfo.url);
  if (newUrl) {
    chrome.tabs.update(tabId, { url: newUrl });
  }
});

chrome.tabs.onActivated.addListener(async ({ tabId }) => {
  const tab = await chrome.tabs.get(tabId);
  if (!tab.url) return;

  const newUrl = addUdmParam(tab.url);
  if (newUrl) {
    chrome.tabs.update(tabId, { url: newUrl });
  }
});
