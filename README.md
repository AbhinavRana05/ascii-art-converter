# ASCII Studio

Turn any image into **detailed ASCII art** right in your browser using a dark charcoal interface with bright lime accents. Upload a photo by clicking or dragging and dropping, preview it while keeping its aspect ratio, adjust output resolution and optional image settings, and copy the text or download it as a `.txt` file.

Built with **React + Vite**, JavaScript, HTML, CSS, and the **HTML Canvas API**. All image processing happens locally in the user's browser with no server uploads, accounts, or tracking.

---

## 1. Try it in 30 seconds

1. Download this repo (**Code → Download ZIP**, then unzip) or `git clone` it from the root folder of the project.
2. Install dependencies and start the development server in a terminal:
   ```bash
   npm install
   npm run dev
   ```
3. Open the local app URL shown in your terminal in a modern web browser.
4. Click the upload area or drag and drop a **PNG, JPG, JPEG, or WEBP** image to preview it, adjust controls, and copy or download the ASCII output.

## 2. Customise and adjust (optional)

| Control / Option | What it does |
|---|---|
| **Resolution slider** | Adjusts output resolution and recalculates the ASCII artwork while displaying the current value |
| **Brightness adjustment** | Adjusts image brightness when available in the controls |
| **Contrast adjustment** | Adjusts image contrast when available in the controls |
| **Invert brightness** | Inverts brightness mapping when available in the controls |
| **Character-set selection** | Switches between character sets (such as standard, blocks, and simple) when available |
| **Reset** | Resets optional image adjustments back to default |

## Tips for the best result

- **Formats:** Use common supported formats such as PNG, JPG, JPEG, and WEBP, and avoid unsupported file types.
- **Resolution:** Adjust the resolution slider to balance recognizable outlines, faces, and details against readability and output size.
- **Large images:** Larger images are handled carefully so the browser remains responsive during local conversion.

## Controls and actions

| Action | What happens |
|---|---|
| **Upload / Drag & drop** | Selects an image, validates the file type, and shows a preview and filename |
| **Replace / Remove image** | Swaps in a new image or clears the current selection and revokes temporary object URLs |
| **Copy ASCII** | Copies the complete generated ASCII text to the clipboard with a brief confirmation message (or a helpful error if clipboard access fails) |
| **Download TXT** | Downloads the generated ASCII artwork as a `.txt` file (such as `ascii-art.txt`) preserving spaces and line breaks |

## What's in the app

- **Dark charcoal + lime design**: A clean, responsive interface with high-contrast typography, subtle borders, and clear interactive states across desktop, tablet, and mobile screens.
- **Local image upload & preview**: Click or drag-and-drop upload, file validation, filename display, aspect-ratio-preserving preview, and object URL cleanup.
- **Canvas ASCII engine**: Pixel sampling via the HTML Canvas API with character-cell aspect correction, perceptual luminance (`0.299 * red + 0.587 * green + 0.114 * blue`), and density-ordered ASCII characters.
- **Dedicated ASCII output panel**: Monospaced text rendering that preserves spaces, line breaks, and horizontal/vertical scrolling without unwanted line wrapping, plus empty, loading, and error states.
- **Copy & `.txt` export**: One-click clipboard copy and `.txt` file download disabled when no output has been generated.
- **Privacy by design**: Runs locally in the browser without sending images to external servers or adding analytics or accounts.

## Built with this prompt

[`ASCII_STUDIO_PROMPT.md`](ASCII_STUDIO_PROMPT.md) contains the full specification used with **Claude Code, Antigravity, or another AI coding assistant** to inspect, build, and improve **ASCII Studio** in React + Vite.

## Files

| File / Area | What it is |
|---|---|
| `package.json` | Project dependencies and scripts (including `npm run dev`) |
| `src/App.jsx` | Main React application component and UI state |
| `src/App.css` | Application component styles and responsive layout rules |
| `src/index.css` | Base styles, dark charcoal theme, and lime accent styling |
| `src/` | Additional React components and conversion modules |
| `ASCII_STUDIO_PROMPT.md` | Project specification and testing checklist for AI coding assistants |

## How it works

1. **Upload & validate.** The user picks or drops a file (PNG, JPG, JPEG, or WEBP). Unsupported files show a helpful message, valid files display a preview and filename, and temporary object URLs are revoked when no longer needed.
2. **Canvas & aspect ratio.** The image is drawn onto an HTML `<canvas>` at the chosen output width, with height scaled by the image's aspect ratio plus character-cell aspect correction so text proportions stay natural.
3. **Luminance & character mapping.** Pixel RGB values are read from the canvas and converted to brightness using perceptual luminance (`0.299 * red + 0.587 * green + 0.114 * blue`), then mapped from dense characters (dark areas) to lighter characters (bright areas).
4. **Monospaced output & export.** Rows are joined into monospaced text that preserves spacing and line breaks, ready to copy to the clipboard or download as a `.txt` file.
