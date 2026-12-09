// Temporary Adobe reference fixtures for visual QA only.
const referenceApps = [
  ["Adobe Firefly", "firefly_appicon_noshadow_v2_128.png", "https://firefly.adobe.com/"],
  ["Acrobat", "acrobat_reader_appicon_noshadow_128.png", "https://acrobat.adobe.com/"],
  ["Adobe Express", "adobeexpress_appicon_noshadow_128.png", "https://new.express.adobe.com/"],
  ["Photoshop", "ps_appicon_noshadow_128.png", "https://photoshop.adobe.com/"],
  ["Lightroom", "lr_appicon_noshadow_128.png", "https://lightroom.adobe.com/"],
  ["Stock", "st_appicon_noshadow_128.png", "https://stock.adobe.com/"],
  ["Acrobat Sign", "adobe_sign_appicon_noshadow_128.png", "https://adobe.na1.adobesign.com/account/homeJS"],
  ["Fonts", "adobe_fonts_appicons_noshadow_128.png", "https://fonts.adobe.com/"],
  ["Behance", "be_appicon_128.png", "https://www.behance.net/"],
  ["Frame.io", "frameio_appicon_128.png", "https://accounts.frame.io/adobe-login"],
  ["Experience Cloud", "ec_appicon_noshadow_128.png", "https://experience.adobe.com/"],
] as const;

const artworkBase = "https://prod.adobeccstatic.com/unav/assets/";

export const apps = referenceApps.map(([label, artwork, href]) => ({
  label,
  iconSrc: artworkBase + artwork,
  href,
}));
