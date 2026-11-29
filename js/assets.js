const imageUrl=name=>new URL(`../assets/images/${name}`,import.meta.url).href;

export const ASSETS=Object.freeze({
  brandLogo:imageUrl('penguin-christmas.png'),
  popupLogo:imageUrl('penguin-general.png'),
  aboutMascot:imageUrl('learncraft-mascot.png'),
  deviceNoticeMascot:imageUrl('apologetic-tactical-penguin-bowing.png'),
  learncraftMascot:imageUrl('learncraft-mascot.png'),
  goLiveStatus:Object.freeze({
    running:imageUrl('golive-running.svg'),
    complete:imageUrl('golive-complete.svg'),
    attention:imageUrl('golive-attention.svg'),
  }),
});

const extensionAssetSources=Object.freeze({
  'assets/images/penguin-general.png':ASSETS.popupLogo,
});

export const extensionAssetUrl=path=>extensionAssetSources[path]||null;

export const fontAssetUrl=name=>new URL(`../assets/fonts/${name}`,import.meta.url).href;
