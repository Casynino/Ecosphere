# Image and video sources

## Client's own material
- `public/brand/*`: made from `Logo_Ecosphere-Solutions.pdf` by `scripts/generate-brand-assets.mjs`.
- `public/images/leadership/*`: portraits supplied by the client, cropped by `scripts/prepare-media.mjs`.
- `public/images/field/*` and `public/videos/*`: chosen from the client's "VIDEO & PICS" folder by
  `scripts/prepare-media.mjs`. Photos were resized and stripped of metadata (including GPS). Video
  clips were trimmed to short sections and exported without sound.

## Mining sector photo
`public/images/field/mining-pump-barge.jpg`: supplied by the client (November 2026), used for the Mining sector.

## Construction site photos
`public/images/field/site-*.jpg`: supplied by the client's engineer (December 2026), used for the Construction sector
and the site gallery on the Projects page.

## Link-share picture
`public/images/stock/hero-savanna.jpg` (used only in the link-share picture, `public/brand/og.jpg`) is the first
frame of "View of a Volcano Surrounded with Clouds" by Mikhail Nilov on Pexels,
https://www.pexels.com/video/8334109/ , used under the Pexels License (free for commercial use,
no attribution required).

The landscape behind the pages is not a photograph: it is drawn in code (`components/layout/SceneArt.tsx`).

## Stock photographs
`public/images/stock/*`: free photographs from Unsplash, used under the Unsplash License
(free for commercial use, no attribution required). Listed here for the record.

| File | Unsplash photo page | Photographer (Unsplash user) |
| --- | --- | --- |
| sunrise-mist.jpg | https://unsplash.com/photos/u5j63i9YVUw | @ato_aikins |
| river-aerial.jpg | https://unsplash.com/photos/Mw6MYQaB0L4 | @ato_aikins |
| crater-green.jpg | https://unsplash.com/photos/BlQTC_JzRLY | @matthewryanstephenson |
| cloud-forest.jpg | https://unsplash.com/photos/HU_iSmQqpK4 | @evstki |
| rainforest-mist.jpg | https://unsplash.com/photos/xFqH9peAlmw | @davidclode |
| green-hills.jpg | https://unsplash.com/photos/oQq2KYU_SAs | @evans_dimsphoto |
| kilimanjaro.jpg | https://unsplash.com/photos/mfX814jtyro | @sickle |
| river-forest.jpg | https://unsplash.com/photos/vkQgb1lZZPQ | @ivoprod |
| forest-canopy.jpg | https://unsplash.com/photos/fqooKAlynf0 | @andrikyrychok_art |
| mangrove-aerial.jpg | https://unsplash.com/photos/jSgCHNQqEQ4 | @nazyhu___ |
| planting-seedling.jpg | https://unsplash.com/photos/EkEdHarUPTs | @vitormonthay |
| hands-soil.jpg | https://unsplash.com/photos/bYZn_C-RswQ | @greenforce_staffing |
| offshore-platform.jpg | https://unsplash.com/photos/guADzpF9pDI | @zacharytheodore |
| solar-farm.jpg | https://unsplash.com/photos/513dBrMJ_5w | @publicpowerorg |
| crop-rows.jpg | https://unsplash.com/photos/xZqfw-VXnYE | @divaris |
| dar-brt.jpg | https://unsplash.com/photos/rxsICm9TK6s | @nichiyoshi |
| dar-aerial.jpg | https://unsplash.com/photos/lZLgqIiFHSw | @_phyllo |

These are stand-ins. Replace them with the client's own photography when it is available
(swap the file, keep the name, or edit `content/media.ts`).
