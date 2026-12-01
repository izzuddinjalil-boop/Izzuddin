NAVAL STRIKE 50 — FROM THESE FILES TO GOOGLE PLAY
==================================================

WHAT IS IN THIS FOLDER
index.html            the game (works offline, no Claude)
manifest.webmanifest  app name, colours, icons
sw.js                 keeps the game on the phone so it plays without internet
icon-*.png            app icons (512 icon is also your Play Store icon)
privacy.html          privacy policy Google asks for - put YOUR email in it first
.nojekyll             leave it in; it lets GitHub show the Google file in step 4

STEP 1 - PUT THE GAME ONLINE (GitHub Pages, free)
- github.com > sign up / sign in
- New repository > name it EXACTLY:  YOURNAME.github.io
  (for you: izzuddinjalil-boop.github.io) > Public > Create
  This special name matters: Google's check file (step 4) must sit at the
  very top of your web address, which only this kind of repository allows.
- Upload ALL files from this folder (unzipped) into a folder called navalstrike
- Settings > Pages > Branch: main > / (root) > Save
- After 1-2 minutes your game is at:  https://YOURNAME.github.io/navalstrike/
- Your privacy link is:               https://YOURNAME.github.io/navalstrike/privacy.html

STEP 2 - TURN IT INTO A PLAY STORE FILE (PWABuilder, free)
- Open pwabuilder.com > paste your game link > Start
- Package For Stores > Android > Generate package (Google Play option)
- Package ID: something like  com.izu.navalstrike  (cannot change later)
- Download the zip. KEEP IT SAFE FOREVER - it holds your signing key
  (signing.keystore + signing-key-info.txt). Lose it = you can never update the app.
- Inside you get:  app-release-signed.aab  (this goes to Google Play)
                   assetlinks.json

STEP 3 - GOOGLE PLAY CONSOLE
- play.google.com/console > sign up > pay USD 25 one time > verify ID
- Create app > upload the .aab file
- New personal accounts: run a CLOSED TEST with at least 12 testers
  who stay opted in for 14 days in a row, then apply for production.
- To sell it (paid app) set up a payments/merchant profile in the Console.

STEP 4 - REMOVE THE ADDRESS BAR (important)
- In your GitHub repository (at the TOP level, not inside navalstrike):
  Add file > Create new file
- Name it exactly:  .well-known/assetlinks.json
- Also create an empty file at the top level named  .nojekyll
- Paste the contents of the assetlinks.json from PWABuilder > Commit
- In Play Console > Setup > App signing, copy the "App signing key
  certificate SHA-256" and add it into that same assetlinks.json too
  (PWABuilder's guide shows how). Without this, the app shows a browser bar.

NOTE: the app loads from your GitHub page the first time it opens, then
plays fully offline. Keep the GitHub repository online.
