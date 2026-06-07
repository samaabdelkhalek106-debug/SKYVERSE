
# SKYVERSE | Connect with your Idols

This is a premium fan-engagement platform built with Next.js, Tailwind CSS, and Capacitor. It features a custom Admin Dashboard, real-time community management, aesthetic fan letters, and a mobile-ready architecture.

## 🚀 How to Export from Firebase Studio

Since this environment is a cloud-based IDE, you can export your project to your local machine or GitHub using these methods:

### 1. Using the Terminal (Recommended for GitHub)
There is a built-in terminal at the **bottom** of this workspace. 

**How to find it:**
- **Look at the bottom toolbar:** Look for a small icon that looks like a command prompt `>_` or the word **"Terminal"**.
- **If it's hidden:** Click the `>_` icon in the bottom-left or bottom-right utility bar to "slide" the panel up.
- **Keyboard Shortcut:** Press `Ctrl + \`` (the backtick key next to the '1') to toggle the terminal window.
- **Fixed Position:** Note that the terminal is fixed to the bottom panel and cannot be moved to the top of the screen.

**Commands to push to GitHub:**
1. **Create a new repository** on GitHub.
2. **In the terminal**, run:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: SKYVERSE platform launch"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo-name>.git
   git push -u origin main
   ```

### 2. Manual Download
If you want to download individual files to your local machine:
1. Right-click on any file or folder in the **File Explorer** on the left.
2. Select **Download** (if available in your browser) or copy the content into a local file.
3. For the entire project, the GitHub method above is the fastest way to "download" everything at once.

## 📱 Mobile Device Access (Phone/Tablet)

If you are accessing this workspace on a phone and only see "Preview" and "Chat", follow these steps to see the full IDE (File Explorer/Terminal):

1. **Request Desktop Site**: In your mobile browser (Chrome or Safari), open the menu and select **"Request Desktop Site"**.
2. **Refresh**: The page will reload showing the full desktop interface.
3. **Landscape Mode**: Rotate your phone to landscape to better navigate the file explorer and terminal.

### 🛠 Troubleshooting Mobile Terminal
If the terminal is still not visible on mobile:
- **Icon Search**: Look for the small `>_` symbol in the **extreme bottom-left corner** of the browser window.
- **Important Note**: Do NOT click the orange/yellow floating button with a squiggle icon (Annotate). That is a chat tool, not the terminal.
- **Pinch to Zoom**: Sometimes the UI is small; zoom in on the bottom bar to find the "Terminal" tab.
- **Browser Compatibility**: Ensure you are using the latest version of Chrome or Safari.

## 📱 Mobile Release (Google Play / App Store)

The project is configured with **Capacitor**. To build for mobile:
1. Export the project to your local machine.
2. Install dependencies: `npm install`.
3. Build the web project: `npm run static-export`.
4. Add the Android platform: `npx cap add android`.
5. Open in Android Studio: `npx cap open android`.

## ✨ Features

- **Custom Branding**: Admins can customize community names, colors (Brand, Accent, Name), logos, and hero banners.
- **Typography Control**: Admins can change button text ("Join") and labels ("Fans") as well as their specific colors.
- **Interactive Communities**: Join communities, like/comment on posts, and watch live streams.
- **Aesthetic Fan Letters**: Send decorated letters with stickers and media to artists.
- **Artist Moments**: 24-hour stories with fan interactions.
- **AI Translation**: Automatic post and live stream translation based on user preferences.
- **Dark Mode**: High-contrast Dark Navy and Sky Blue theme.
- **Mobile Ready**: Configured with Capacitor for Android and iOS release.

## 🛠 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS
- **Components**: Shadcn/UI & Lucide Icons
- **Mobile**: Capacitor
- **AI**: Genkit (for content moderation and translation)
