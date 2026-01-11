export const SITE = {
  website: "https://vardapetyan.dev",
  author: "Davit Vardapetyan",
  profile: null,  // Why not to set the same: both website and profile
  desc: "A website, that serves for me both as a personal and blog website",
  title: "Jigit's Blog",
  ogImage: "personal_blog_og_img.jpg", // Find a good image and place under /public
  lightAndDarkMode: true,
  postPerIndex: 4,
  postPerPage: 4,
  scheduledPostMargin: 15 * 60 * 1000, // 15 minutes
  showArchives: true,
  showBackButton: true, // show back button in post detail
  editPost: {
    enabled: false,
    text: "Edit page",
    url: null,
  },
  dynamicOgImage: true,
  dir: "ltr", // "rtl" | "auto"
  lang: "en", // html lang code. Set this empty and default will be "en"
  timezone: "Asia/Yerevan", // May be necessary to change in the future, especially when deployed somewhere
} as const;
