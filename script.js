async function getLastPullRequest() {
  const res = await fetch(
    "https://api.github.com/search/issues?q=repo:expressjs/express+is:pr+is:closed+Update+Readme",
  );
  const data = await res.json();
  const pullRequestMeta = data.items[0];
  return {
    url: pullRequestMeta.html_url,
    createdAt: pullRequestMeta.created_at,
  };
}

function daysSinceLastPR(date) {
  const convertedDate = new Date(date);
  const now = new Date();
  const diff = now - convertedDate;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  return days;
}

addEventListener("DOMContentLoaded", async () => {
  const pr = await getLastPullRequest();
  const dayEl = document.getElementById("day");
  dayEl.textContent = daysSinceLastPR(pr.createdAt);
  const prLink = document.getElementById("pr_link");
  prLink.setAttribute("href", pr.url);
});
