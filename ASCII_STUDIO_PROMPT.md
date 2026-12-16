# ASCII Studio: Build and Improve the Image-to-ASCII Converter

Use this prompt with **Claude Code, Antigravity, or another AI coding assistant** from the root folder of the existing `ascii-art-converter` project.

The project already uses **React + Vite**. First inspect the existing codebase, understand what is already implemented, and then improve it without unnecessarily replacing working features or changing the technology stack.

---

## THE GOAL

Build a polished, responsive web application called **ASCII Studio** that transforms a user's image into detailed ASCII art.

A user should be able to upload an image, see its preview, generate ASCII artwork, adjust the output resolution, and copy or download the result.

The application should feel like a finished creative tool—not a basic coding demo. Keep the existing dark charcoal visual direction and lime accent colour, but improve the clarity, spacing, typography, responsiveness, and overall visual quality wherever needed.

## FIRST: INSPECT THE EXISTING PROJECT

Before changing anything:

- Inspect `package.json`, `src/App.jsx`, `src/App.css`, `src/index.css`, and the other files in `src/`.
- Identify which features already work and which are incomplete.
- Keep the existing React + Vite setup.
- Reuse and improve the current components and styles where practical.
- Do not delete working functionality just to rewrite it.
- Do not add a dependency unless it provides a clear benefit. Prefer browser APIs and existing packages.
- If a requirement is already implemented correctly, preserve it.

## THE DESIGN

Create a premium, modern interface for a creative image-conversion tool.

- Use a deep charcoal or near-black background with subtle tonal variation.
- Use a bright lime accent for primary actions and important highlights.
- Use readable typography and consistent spacing.
- Use subtle borders, rounded corners, and restrained shadows.
- Keep the interface clean and uncluttered; the uploaded image and ASCII result should be the main focus.
- Make buttons, sliders, upload areas, and other controls visually consistent.
- Add clear hover, focus, active, disabled, and loading states.
- Avoid excessive gradients, glowing effects, animations, or decorative elements that reduce readability.
- Ensure text and controls have sufficient contrast.

## IMAGE UPLOAD AND PREVIEW

The user must be able to add an image in either of these ways:

- Click the upload area and choose a file.
- Drag and drop an image onto the upload area.

Requirements:

- Accept common image formats such as PNG, JPG, JPEG, and WEBP.
- Validate the selected file and show a helpful message for unsupported files.
- Show the selected image's filename.
- Display a clear image preview while preserving its aspect ratio.
- Provide an option to replace or remove the selected image.
- Handle large images carefully so the browser remains responsive.
- Revoke temporary object URLs when they are no longer needed to avoid memory leaks.
- Do not upload the image to a server. Image processing should happen locally in the browser.

## ASCII CONVERSION ENGINE

Use the **HTML Canvas API** to read image pixels and convert them into ASCII characters.

The conversion process should:

1. Load the selected image.
2. Draw it to a canvas at the requested output width.
3. Calculate the output height using the source image's aspect ratio.
4. Apply a character-cell aspect correction so the resulting text artwork does not look unnaturally stretched.
5. Read the canvas pixel data.
6. Calculate each pixel's brightness using a perceptual luminance formula, for example:

   `brightness = 0.299 * red + 0.587 * green + 0.114 * blue`

7. Map the brightness value to a character in a density-ordered ASCII character set.
8. Build the output row by row and display it as text.

Important quality requirements:

- Dark image regions should use dense characters; bright regions should use lighter characters.
- Preserve recognizable details such as faces, outlines, and object shapes as much as possible.
- Use a monospaced font and preserve whitespace exactly.
- Keep line lengths consistent.
- Avoid inserting unwanted wrapping inside the ASCII output.
- Make sure the output remains readable at different resolutions.
- Handle image-loading and canvas errors gracefully.

Use a sensible default character set, ordered from visually dense to visually light. If useful, allow the user to choose between a few character sets, such as standard, blocks, and simple.

## CONTROLS

Provide useful controls without overwhelming the interface.

### Resolution

- Add a resolution slider.
- Provide a sensible default value.
- Display the current resolution value.
- Recalculate the ASCII output when the resolution changes.
- Keep the control responsive and avoid unnecessary repeated work.

### Optional image adjustments

If they can be added without making the application unstable, include:

- Brightness adjustment.
- Contrast adjustment.
- Invert brightness.
- Character-set selection.

Show the current values clearly and provide a reset option for adjustments.

## ASCII OUTPUT

The generated artwork should appear in a dedicated output panel.

- Display the output using a monospaced font.
- Preserve spaces and line breaks.
- Allow the user to scroll through large output.
- Prevent the browser from wrapping long ASCII lines.
- Keep the output panel visually distinct from the image preview.
- Show a helpful empty state before an image is selected.
- Show a loading or processing state while conversion is running.
- If no output can be generated, explain what the user should do.

The output should remain text—not a screenshot—so users can copy it and save it as a text file.

## COPY AND DOWNLOAD

Add two working actions:

### Copy ASCII

- Copy the complete generated ASCII text to the clipboard.
- Show a brief success message after copying.
- Handle clipboard permission errors with a helpful message.
- Do not show a success message if copying failed.

### Download TXT

- Download the generated artwork as a `.txt` file.
- Use a sensible filename, such as `ascii-art.txt`.
- Include the complete ASCII output, preserving spaces and line breaks.
- Release temporary download object URLs after use.

Disable these actions when there is no generated output.

## RESPONSIVE BEHAVIOUR

The application must work well on desktop, tablet, and mobile.

- Use a clear desktop layout that gives enough room to the image preview and ASCII output.
- Stack sections vertically on narrow screens.
- Keep upload and action buttons easy to tap.
- Make sliders usable on touch screens.
- Keep the ASCII output horizontally scrollable when necessary.
- Avoid page-level horizontal overflow.
- Ensure headings and controls do not overlap at small screen sizes.

## ACCESSIBILITY AND USABILITY

- Use semantic HTML elements.
- Give file inputs and controls accessible labels.
- Make interactive elements keyboard accessible.
- Provide visible keyboard-focus styles.
- Do not rely on colour alone to communicate errors or success.
- Use clear, concise messages for validation and processing states.
- Respect reduced-motion preferences if animations are used.

## PERFORMANCE AND CODE QUALITY

- Keep the conversion logic separate from the main UI where practical.
- Use clear, descriptive function and variable names.
- Avoid unnecessary React re-renders.
- Avoid recalculating the ASCII output when unrelated UI state changes.
- Handle image load failures and invalid files.
- Keep the browser responsive when processing larger images.
- Add comments only where they clarify non-obvious logic.
- Do not leave placeholder buttons or controls that do nothing.
- Do not introduce console errors or warnings.

## PRIVACY

All image processing must happen locally in the user's browser.

- Do not send images to an external API or server.
- Do not add analytics or tracking.
- Do not require user accounts or sign-in.
- Do not store uploaded images unless the user explicitly chooses a local download.

## TESTING CHECKLIST

After implementation, run the project and verify the following:

- [ ] The app starts with `npm run dev`.
- [ ] The page renders without console errors.
- [ ] A PNG image can be uploaded.
- [ ] A JPG/JPEG image can be uploaded.
- [ ] A WEBP image can be uploaded.
- [ ] Drag-and-drop upload works.
- [ ] The image preview displays correctly.
- [ ] Unsupported files produce a helpful error.
- [ ] ASCII output is generated and recognizable.
- [ ] Changing resolution updates the output.
- [ ] Copy ASCII works.
- [ ] Download TXT works and preserves formatting.
- [ ] Replace and remove image actions work.
- [ ] The layout works on desktop and mobile.
- [ ] Large output can be viewed without breaking the page.
- [ ] There are no non-functional buttons or controls.

If a test cannot be performed in your environment, say so clearly instead of claiming it passed.

## HOW TO WORK

Work in small, verifiable steps:

1. Inspect the current project and report what is already implemented.
2. Identify the most important issues or missing features.
3. Improve the existing implementation while preserving working behaviour.
4. Run the application and check for errors.
5. Test the main user flows using the checklist above.
6. Summarize the files changed, features completed, and any remaining limitations.

Do not stop after only describing what should be done. Make the changes in the project files.

Do not replace the project with a single standalone HTML file. Keep the existing **React + Vite** project structure.

If a requirement is ambiguous or a major change could overwrite existing work, ask before making that change.

---

## OPTIONAL FUTURE IDEAS

Only implement these after the core application is reliable:

- Live conversion preview.
- Multiple ASCII character-set presets.
- Coloured ASCII output.
- Export as HTML.
- Export as PNG.
- Full-screen output view.
- Adjustable output font size.
- Side-by-side comparison of the original image and ASCII result.

Prioritize a reliable, high-quality core experience over adding many features.

---

**Project name:** ASCII Studio  
**Project type:** Image-to-ASCII web application  
**Current stack:** React, Vite, JavaScript, HTML, CSS, HTML Canvas API  
**Primary objective:** Convert uploaded images into recognizable, adjustable, downloadable ASCII artwork.
