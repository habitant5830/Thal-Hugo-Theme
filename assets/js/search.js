(() => {
  const input = document.querySelector("#blog-search-input");
  const indexElement = document.querySelector("#search-index");
  const resultsContainer = document.querySelector("#search-results");
  const status = document.querySelector("#search-status");
  const postList = document.querySelector(".post-list");
  const pagination = document.querySelector(".pagination");

  if (!input || !indexElement || !resultsContainer || !status || !postList) {
    return;
  }

  let searchIndex;

  try {
    searchIndex = JSON.parse(indexElement.textContent);
  } catch {
    return;
  }

  function createResult(post) {
    const article = document.createElement("article");
    article.className = "post-entry";

    const heading = document.createElement("h2");
    const link = document.createElement("a");

    link.href = post.url;
    link.textContent = post.title;

    heading.appendChild(link);

    const date = document.createElement("p");
    date.className = "post-meta";
    date.textContent = post.date;

    const description = document.createElement("p");
    description.textContent = post.description;

    article.append(heading, date, description);

    return article;
  }

  function searchPosts() {
    const query = input.value.trim().toLowerCase();

    resultsContainer.replaceChildren();

    if (!query) {
      resultsContainer.hidden = true;
      status.hidden = true;
      postList.hidden = false;

      if (pagination) {
        pagination.hidden = false;
      }

      return;
    }

    const terms = query.split(/\s+/);

    const matches = searchIndex.filter((post) => {
      const searchableText = [post.title, post.description, post.content]
        .join(" ")
        .toLowerCase();

      return terms.every((term) => searchableText.includes(term));
    });

    postList.hidden = true;

    if (pagination) {
      pagination.hidden = true;
    }

    resultsContainer.hidden = false;
    status.hidden = false;

    if (matches.length === 0) {
      status.textContent = "No articles found.";
      return;
    }

    status.textContent = `${matches.length} ${
      matches.length === 1 ? "article" : "articles"
    } found.`;

    matches.forEach((post) => {
      resultsContainer.appendChild(createResult(post));
    });
  }

  input.addEventListener("input", searchPosts);
})();
