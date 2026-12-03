# Birthday Surprise

A romantic, responsive birthday website made with HTML, CSS, and vanilla JavaScript. It works as a normal website on iPhone Safari, Android Chrome, tablets, and desktop browsers—there is no app or APK to install.

## 1. Create, open, and run the project

1. Install [Visual Studio Code](https://code.visualstudio.com/).
2. Create a folder named `birthday-surprise`. In VS Code, choose **File → Open Folder…** and open it.
3. In the VS Code Explorer, create `index.html`, `README.md`, and the folders `css`, `js`, `images`, and `music`. Inside `css`, create `style.css`; inside `js`, create `script.js`.
4. Open each file in VS Code, add or edit its contents, and save with **Ctrl+S**.
5. To preview it on your computer, open `index.html` in a browser. For a local web server, install the free **Live Server** extension in VS Code, right-click `index.html`, and choose **Open with Live Server**.
6. Save changes and refresh the browser to see them.

The site uses relative paths, so the same files work locally and on GitHub Pages. Google Fonts are optional; the page falls back to system fonts if they cannot load.

## 2. Personalize the page

Open `index.html` and replace the clearly marked sample copy:

- Change `My Love` in the welcome heading to his name or nickname.
- Replace the birthday message, story-card copy, and timeline examples with your own words and real memories.
- Edit the paragraphs in the `letter-text` section for your personal letter. Change the greeting and sign-off there too.
- Update each photo caption and image `alt` text to match the photo.

In `js/script.js`, set `BIRTHDAY_DATE` to a future date in `YYYY-MM-DD` format (for example, `2027-01-15`) if you want a countdown. Leave it as an empty string to show the birthday celebration without one. A date today or in the past also shows the celebration without a countdown.

## 3. Add your photos

1. Put your own image files in the `images` folder.
2. The gallery currently uses `memory1.png` through `memory6.png`. Replace these files or update the corresponding `src` values in the gallery in `index.html`.
3. Replace the sample captions and `alt` descriptions in the same gallery entries.

If a photo is missing, the gallery shows a friendly placeholder instead of a broken-image icon. You do not need to edit JavaScript to change photo filenames.

## 4. Add background music

1. Add an audio file that you have permission to use to the `music` folder.
2. Name it `birthday-song.mp3`, or update the `<source src="…">` path in `index.html`.
3. The song plays continuously and loops when the **Open Your Surprise** button is tapped.

## 5. Test on a phone

- After publishing, open the GitHub Pages URL directly in Safari on iPhone or Chrome on Android.
- For a local test, connect the phone and computer to the same Wi-Fi. In VS Code settings, search for **Live Server: Host** and set it to `0.0.0.0`, then start Live Server. Open `http://COMPUTER-IP:5500/birthday-surprise/` on the phone, substituting the computer's local IPv4 address and the actual port/path shown by Live Server. Allow the server through Windows Firewall on your private network if prompted. If this is inconvenient, verify on the phone after publishing instead.
- Try portrait and landscape layouts, the gallery lightbox, envelope, and music controls. Check the page with music muted as well.

The design adapts to narrow screens, uses touch-friendly controls, and respects the device's reduced-motion preference.

## 6. Publish a free HTTPS link with GitHub Pages

GitHub Pages is free for public repositories. A public repository means anyone can view and download its contents, including the website's text, photos, and music. Do not upload anything you want to keep private, and only use media you have permission to publish.

1. Create an account at [github.com](https://github.com/) if you do not already have one, and verify your email.
2. On GitHub, choose **New repository**. Give it a name such as `birthday-surprise`, select **Public**, and create the repository.
3. Upload the **contents** of this `birthday-surprise` folder—not an extra enclosing `birthday-surprise` folder—to the repository's root. The root should show `index.html` and the `css`, `js`, `images`, and `music` folders. On the repository page, choose **Add file → Upload files**, drag those items into the upload area, then commit the upload to the `main` branch.
4. Open the repository's **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**. Set the branch to **main**, the folder to **/(root)**, then save.
6. Wait for the Pages deployment to finish. In **Settings → Pages**, GitHub displays the published address. For a repository named `birthday-surprise`, it will typically look like:

   `https://YOUR-USERNAME.github.io/birthday-surprise/`

7. Open that address in a private/incognito browser window and on your phone. Confirm the page loads and that the photos and music work. GitHub Pages can take a few minutes to publish or update; deployment is not complete until you have verified the live link.
8. Share the verified HTTPS URL in WhatsApp. You can paste it into a chat and send it like any other link.

If you change files later, upload or commit the changes to `main` and wait for Pages to redeploy.
