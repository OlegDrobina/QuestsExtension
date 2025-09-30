console.log("Background service worker running…");

chrome.webRequest.onCompleted.addListener(
  (details) => {
    console.log("Intercepted:", details.url);
    if (
      details.url.includes(
        "/0/conf/content/img/SectionActionsDashboard-FacebookMessageTabImage.svg"
      )
    ) {
      chrome.tabs.query({ url: "https://work.creatio.com/*" }, (tabs) => {
        for (const tab of tabs) {
          chrome.tabs.sendMessage(tab.id, {
            action: "ticketReview",
          });
        }
      });
    } else if (
      details.url.includes(
        "/0/conf/content/img/BaseSectionV2-AnalyticsDataViewIcon.svg"
      )
    ) {
      chrome.tabs.query({ url: "https://work.creatio.com/*" }, (tabs) => {
        for (const tab of tabs) {
          chrome.tabs.sendMessage(tab.id, {
            action: "ticketReviewLeft",
          });
        }
      });
    }
  },
  { urls: ["http://localhost:1025/*", "https://work.creatio.com/*"] }
);
