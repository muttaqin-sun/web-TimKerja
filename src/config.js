// Central place for links that change between environments.

// Replace the file id with the app-release.apk file id from Google Drive.
export const DOWNLOAD_URL =
  "https://drive.google.com/file/d/REPLACE_WITH_APK_FILE_ID/view?usp=sharing";

export const CONTACT_EMAIL = "halo@timkerja.app";

export const isExternal = (href) => /^https?:\/\//.test(href);
