# How to edit this website

Everything is plain files. Edit them directly on github.com and the live site updates by itself in about one minute. Nothing to install.

**How to edit a file on GitHub:** open your repository, click the file, click the pencil icon (top right of the file), make the change, then click **Commit changes** (green button). Wait a minute, then refresh the site (press Ctrl+F5 or Cmd+Shift+R to skip the old copy).

## Which file does what
| I want to change… | Open this file |
|---|---|
| Any text, a link, a date, an email or phone number, which photo shows where | `content.js` |
| Colors, fonts, spacing, size of things | `style.css` |
| Page tab title or the preview text shown when the link is shared | `index.html` |
| Add or replace photos | upload them next to the other files (same place as `index.html`) |

## Change a text
Open `content.js`, find the sentence (use Ctrl+F on the page), change the words between the quotes. Do not delete the quotes or the commas.

## Change a photo
1. In your repository click **Add file > Upload files**, drag in the new photo (the file itself, not a folder), and commit.
2. In `content.js`, write the new file name where the old one was (for example `portrait-suit.webp` becomes `my-new-photo.jpg`). To replace a photo with the same name, just upload the new file with that exact name and commit..
Tip: photos around 1500 px wide keep the site fast.

## Move a photo to another place
In `content.js`, cut the file name from where it is and paste it where you want it. Photos in the home page are in `home`, the About page in `about`, and Experience & Work in `work`. A photo works best if it is used in one place only.

## Add or remove a gallery photo
Upload the photo, then in `content.js` find `gallery:` at the bottom. Copy one line, change `src` (file name), `cat` (Architecture, Street, Nature or After dark) and `caption`. Delete a line to remove a photo. `featured: true` is the big photo, `home: true` is shown on the home page.

## Colors
Open `style.css`. The first 8 lines are the colors. Change the code after each name (for example `--gold:#C99B65;`) and commit. Any color picker website gives you the code.

## Add or change a video
In `content.js`, paste the normal link (TikTok, Instagram or YouTube) inside the quotes of the matching list: `presentations` and `reels` (Experience & Work page), `football` and `onCamera` (Hobbies page). It becomes a video player automatically.

## Add a social link
In `content.js`, find `socials`. Paste the link between the quotes after `url:`. A link left as `""` stays hidden. LinkedIn is empty now: paste your profile address there.

## Turn the Hobbies page on or off
At the top of `content.js`: `hobbies: true` shows it, `hobbies: false` removes it everywhere (menu, home page, links). `photography`, `football` and `interests` switch those sections inside the page. This only hides it from the website; it does not make anything private.

## If the page goes white
Something in `content.js` is probably missing a quote or comma. Open the site, press F12, look at the red message in Console, or undo your last change: on GitHub, open `content.js`, click **History**, and restore the version before.
