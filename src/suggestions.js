// This is the only vibecoded file :) I mean come on you expect me to work all this out? I'm LEARNING OK.
const FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSeIy3IpSzKEBj3VWWMzy6kfNGopfRMgq3DBTf3VZ2DRd2g7-g/formResponse';
const ENTRY_ID = 'entry.1794982560';

// 1. Append an item by submitting to Google Forms
async function appendItem(newItem) {
  const formData = new FormData();
  formData.append(ENTRY_ID, newItem);

  try {
    // 'no-cors' sends the data silently without browser security blocks
    await fetch(FORM_URL, {
      method: 'POST',
      mode: 'no-cors',
      body: formData
    });
    console.log('Suggestion submitted!');
  } catch (error) {
    console.error('Submission failed:', error);
  }
}

// 2. Prompt user and trigger save
function suggest() {
  const newSuggest = prompt('Enter your idea here!');
  if (newSuggest && newSuggest.trim() !== '') {
    appendItem(newSuggest.trim());
  }
}
