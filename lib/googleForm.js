/** Public Google Form URL (viewform or forms.gle link). */
function getGoogleFormUrl() {
  return (process.env.GOOGLE_FORM_URL || '').trim();
}

function googleFormConfigured() {
  return Boolean(getGoogleFormUrl());
}

module.exports = { getGoogleFormUrl, googleFormConfigured };
