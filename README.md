# Corina Torres — Game Design & Development Portfolio

Your complete, standalone portfolio: HTML, CSS, JavaScript, images, videos, résumé, and project documents. There is no database, account system, build step, package installation, or ChatGPT service needed to run this copy.

## 1. Open the files and change the text

1. Unzip `Corina-Torres-Portfolio.zip`. Open the `corina-torres-portfolio` folder inside it.
2. Open this folder in a code editor such as VS Code: **File → Open Folder**.
3. Select **index.html**. This contains the text on the home page and all four project detail views.
4. Press **Command+F** on Mac or **Ctrl+F** on Windows. Search for a sentence from the website, or one of the comment labels in the table below.
5. Change the words between the HTML tags. For example:

   ```html
   <p>I’m Corina. Here is my updated introduction.</p>
   ```

   Keep the `<p>` and `</p>` tags. Text inside `<!-- comments -->` is editing guidance and does not display on the website.
6. Save the file. Double-click **index.html** in Finder or File Explorer to view your local copy in a browser. Refresh the browser after saving another change. Keep the other files and the `assets` folder beside `index.html`.
7. You can also preview with your editor’s local web server. If you already have Python installed, run `python3 -m http.server 8000` inside this folder and visit `http://localhost:8000`. Stop it with Ctrl+C.

### Which file controls what?

| File | What to edit |
| --- | --- |
| `index.html` | Headlines, bio, skills, dates, project summaries, full project stories, captions, and links. |
| `style.css` | Colors, fonts, spacing, and layout. The `:root` block at the top contains the main theme colors. |
| `script.js` | Opening and closing the project views, keyboard behavior, and next-project labels. You do not need to edit this for ordinary paragraph changes. |
| `assets/` | Photographs, screenshots, both trailers, your résumé, and downloadable project documents. |
| `vercel.json` | Hosting settings, already prepared for this folder. |

### Find the right section in index.html

| Search for | Edits this part |
| --- | --- |
| `HERO:` | Main headline and introduction. |
| `HOME PAGE PROJECT CARDS:` | Short project descriptions on the main page. |
| `GAMENITE:` | The multiplayer web development project. |
| `ABOUT:` | Biography, technical skills, and education. |
| `CONTACT:` | Contact invitation, email, LinkedIn, and GitHub. |
| `PROJECT DETAIL: GUERDON` | The full Guerdon & Glory project view. |
| `PROJECT DETAIL: VESTIGE` | The full Vestige project view. |
| `PROJECT DETAIL: STEEL` | The full Steel Horizons project view. |
| `PROJECT DETAIL: ARTIFACTORIA` | The full Artifactoria project view. |

Project summaries and full project stories are separate pieces of text, so update both when a change applies to both. If you rename a project, also update the `titles` list near the top of `script.js`; this supplies the next-project buttons and browser-tab titles. Keep the existing project IDs and `data-project` values unless you are intentionally changing how the navigation works.

To change a link, edit its `href="..."` value. For your email, update both the visible address and every matching `mailto:` link. For an ampersand, use `&amp;` in HTML.

## 2. Put the portfolio in your own GitHub repository

These instructions use the GitHub website, so no terminal or Git installation is required.

1. Sign in to your GitHub account and open **https://github.com/new**.
2. Name the repository **corina-portfolio** (or another name you prefer). Use your personal account as the owner. You can keep the source repository private.
3. Enable **Add a README file** so the repository starts with a `main` branch, then choose **Create repository**.
4. Open **Add file → Upload files**.
5. In the unzipped `corina-torres-portfolio` folder, select the **contents**: `index.html`, `style.css`, `script.js`, `vercel.json`, `README.md`, and the entire `assets` folder. Drag those items into GitHub. Do not upload the ZIP, and do not put an extra `corina-torres-portfolio` folder around everything in the repository.
6. Enter a message such as **Add portfolio website**, choose to commit directly to `main` for your personal repository, and save the commit. If GitHub instead proposes a branch or pull request, merge it into `main` to publish the uploaded files there.
7. Confirm that you can see `index.html`, `style.css`, `script.js`, `vercel.json`, and `assets` on the repository’s main page. The `assets` folder should contain the images, videos, résumé, and project documents.

All files in this download are below GitHub’s 25 MiB browser-upload limit per file. Uploading the folder preserves the asset filenames used by the HTML.

## 3. Launch it on your own Vercel account

1. Open **https://vercel.com/new** and sign in, using GitHub if you prefer.
2. Connect GitHub when prompted and give Vercel access to your **corina-portfolio** repository.
3. Find that repository and choose **Import**.
4. Choose your project name. For this download, use these settings:

   | Setting | Value |
   | --- | --- |
   | Framework Preset | **Other** |
   | Root Directory | Repository root (`./`), where `index.html` is located |
   | Build Command | Empty / skipped |
   | Output Directory | `.` (one period) |
   | Install Command | Empty / skipped |
   | Environment Variables | None |

   The included `vercel.json` already sets the framework, build, install, and output values. If the dashboard asks for them, use the values above.
5. Select **Deploy** and wait for it to finish. Open the project’s production URL shown in Vercel, usually ending in `.vercel.app`.
6. Open that production URL in a private/incognito window to check the visitor experience. If it asks visitors to log in, check the project’s **Settings → Deployment Protection** and make sure your production site is not protected. Use the production domain when sharing the portfolio.

This deployment runs from your GitHub repository in your own Vercel account. It does not need a ChatGPT login or connection. The existing ChatGPT-hosted preview is a separate copy; edits to it do not automatically update your GitHub repository.

## 4. Change the live text later, directly on GitHub

1. In your **corina-portfolio** repository, open **index.html** on the `main` branch.
2. Click the pencil / **Edit this file** control.
3. Find and change the wording, then select **Commit changes**. Commit to `main`, or merge your change into `main` if you used another branch.
4. Vercel’s GitHub integration automatically deploys that commit. Wait for the new deployment to be ready, then refresh your normal portfolio URL.
5. Keep your local copy up to date before making more local edits. You can download a fresh copy with GitHub’s **Code → Download ZIP**.

For local edits, you can instead save the changed files in your editor and upload those files to the same locations in GitHub using **Add file → Upload files**. Use Git or GitHub Desktop if you prefer a synced development workflow.

## 5. Replace your résumé or add playtesting photos

- **Résumé:** replace `assets/corina-torres-resume.pdf` with your new PDF using the same filename. Upload/commit that file; the résumé links already point to it.
- **New photos:** add your image to `assets`, then duplicate an existing `<figure>...</figure>` block inside the relevant project template in `index.html`. Change the image `src`, descriptive `alt` text, dimensions, and caption. Use a simple filename without spaces, such as `steel-playtest-2.jpg`.
- **Trailer:** replace the matching MP4 in `assets`, or change the `<source src="...">` value in the relevant project template.
- **Colors:** change the values in the `:root` block at the top of `style.css`. The `SUNSET ACCENTS` section controls the colored stripe, highlighted headline, and gradient sections.

## Troubleshooting

- **Vercel shows a 404:** check that `index.html` and `vercel.json` are at the repository root, and that the output directory is a single period (`.`).
- **A photo or video is missing:** check that the complete `assets` folder was uploaded and that the filename matches the HTML exactly, including capitalization.
- **A text edit is not visible:** check whether you edited the home-page card or the full project template. For a live update, confirm that your commit reached `main` and that Vercel deployed it successfully.
- **Only the text appears locally:** unzip the complete folder first, then keep `style.css`, `script.js`, and `assets` beside `index.html`.

## Official references

Hosting instructions checked against the current documentation on September 22, 2026:

- GitHub — uploading files: https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository
- GitHub — editing files: https://docs.github.com/en/repositories/working-with-files/managing-files/editing-files
- Vercel — importing and deploying Git repositories: https://vercel.com/docs/git
- Vercel — static-site build and output settings: https://vercel.com/docs/builds/configure-a-build
- Vercel — vercel.json configuration: https://vercel.com/docs/project-configuration/vercel-json
- Vercel — deployment protection: https://vercel.com/docs/deployment-protection
