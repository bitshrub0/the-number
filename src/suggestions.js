const GIST_ID = '8ec56b2dd5937d96e5619df7fbf5a462';
const GITHUB_TOKEN = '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';
const FILENAME = 'suggestions.json';
const API_URL = `https://api.github.com/gists/${GIST_ID}`;

// 1. Load the shared array from GitHub
async function loadList() {
  const response = await fetch(API_URL, {
    headers: {
      'Authorization': `Bearer ${GITHUB_TOKEN}`,
      'Accept': 'application/vnd.github+json'
    }
  });
  const gist = await response.json();
  // If GitHub returned an error (e.g., Bad credentials or Not Found), show it clearly
  if (!response.ok) {
    console.error('GitHub API Error:', gist.message);
    return [];
  }
  // Automatically grab the first file in the Gist so a filename mismatch won't crash it
  const firstFile = Object.values(gist.files)[0];
  return JSON.parse(firstFile.content);
}

// 2. Append an item and save back to GitHub
async function appendItem(newItem) {
  const currentList = await loadList();
  currentList.push(newItem); // Standard JS .push()

  await fetch(API_URL, {
    method: 'PATCH',
    headers: {
      'Authorization': `Bearer ${GITHUB_TOKEN}`,
      'Accept': 'application/vnd.github+json',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      files: {
        [FILENAME]: {
          content: JSON.stringify(currentList, null, 2)
        }
      }
    })
  });
}

function suggest() {
    loadList()
    newSuggest = prompt("Enter your idea here!")
    if (newSuggest) {
        appendItem(newSuggest)
    }
}
