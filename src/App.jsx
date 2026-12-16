
import { useEffect, useRef, useState } from "react";
import "./App.css";

const ASCII_CHARS = "@#W$9876543210?!abc;:+=-,._ ";

function convertToASCII(image, width = 100) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");

  const aspectRatio = image.height / image.width;
  const height = Math.max(1, Math.floor(width * aspectRatio * 0.5));

  canvas.width = width;
  canvas.height = height;

  ctx.drawImage(image, 0, 0, width, height);

  const imageData = ctx.getImageData(0, 0, width, height);
  const pixels = imageData.data;

  let ascii = "";

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const index = (y * width + x) * 4;

      const r = pixels[index];
      const g = pixels[index + 1];
      const b = pixels[index + 2];

      // Calculate pixel brightness
      const brightness = (0.299 * r + 0.587 * g + 0.114 * b);

      // Map brightness to an ASCII character
      const charIndex = Math.floor(
        (brightness / 255) * (ASCII_CHARS.length - 1)
      );

      ascii += ASCII_CHARS[charIndex];
    }

    ascii += "\n";
  }

  return ascii;
}

function App() {
  const [image, setImage] = useState(null);
  const [fileName, setFileName] = useState("");
  const [ascii, setAscii] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [resolution, setResolution] = useState(100);

  const fileInputRef = useRef(null);

  useEffect(() => {
    return () => {
      if (image) URL.revokeObjectURL(image);
    };
  }, [image]);

  const handleImage = (file) => {
    if (!file || !file.type.startsWith("image/")) return;

    const imageURL = URL.createObjectURL(file);
    const img = new Image();

    img.onload = () => {
      const result = convertToASCII(img, resolution);
      setImage(imageURL);
      setFileName(file.name);
      setAscii(result);
    };

    img.onerror = () => {
      URL.revokeObjectURL(imageURL);
      alert("Unable to load this image.");
    };

    img.src = imageURL;
  };

  useEffect(() => {
    if (!image) return;

    const img = new Image();

    img.onload = () => {
      setAscii(convertToASCII(img, resolution));
    };

    img.src = image;
  }, [resolution, image]);

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    handleImage(e.dataTransfer.files[0]);
  };

  const copyASCII = async () => {
    await navigator.clipboard.writeText(ascii);
    alert("ASCII artwork copied!");
  };

  const downloadASCII = () => {
    const blob = new Blob([ascii], { type: "text/plain" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "ascii-art.txt";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="app">
      <nav className="navbar">
        <div className="brand">
          <div className="brand-icon">A</div>
          <span>ASCII<span className="brand-light">Studio</span></span>
        </div>

        <div className="nav-center">IMAGE TO ASCII CONVERTER</div>

        <div className="nav-right">
          <span className="status-dot"></span>
          <span>Browser-based processing</span>
        </div>
      </nav>

      <main className="main-container">
        <section className="hero">
          <div className="eyebrow">
            <span className="eyebrow-line"></span>
            CREATIVE IMAGE TOOL
          </div>

          <h1>
            Turn images into
            <br />
            <span>textual art.</span>
          </h1>

          <p>
            Transform your favorite images into beautiful ASCII artwork.
            Upload, customize, and create something unique.
          </p>
        </section>

        <section className="workspace">
          <div className="section-heading">
            <div>
              <span className="section-number">01</span>
              <h2>Upload your image</h2>
            </div>
            <span className="supported-formats">JPG · PNG · WEBP</span>
          </div>

          <div
            className={`upload-area ${isDragging ? "dragging" : ""} ${image ? "has-image" : ""}`}
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current.click()}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              hidden
              onChange={(e) => handleImage(e.target.files[0])}
            />

            {image ? (
              <div className="image-preview">
                <img src={image} alt="Uploaded preview" />
                <div className="image-overlay">
                  <span>Click to replace image</span>
                </div>
              </div>
            ) : (
              <div className="upload-content">
                <div className="upload-icon">↑</div>
                <h3>Drop your image here</h3>
                <p>or click to browse files</p>
                <span className="file-limit">
                  Supported formats: PNG, JPG, WEBP
                </span>
              </div>
            )}
          </div>

          {fileName && (
            <div className="file-info">
              <span>✓</span>
              {fileName}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setImage(null);
                  setAscii("");
                  setFileName("");
                }}
              >
                Remove
              </button>
            </div>
          )}

          <div className="section-heading output-heading">
            <div>
              <span className="section-number">02</span>
              <h2>ASCII preview</h2>
            </div>
            <span className="preview-label">LIVE PREVIEW</span>
          </div>

          {image && (
            <div className="controls">
              <label htmlFor="resolution">
                Resolution <strong>{resolution}</strong>
              </label>

              <input
                id="resolution"
                type="range"
                min="40"
                max="180"
                value={resolution}
                onChange={(e) => setResolution(Number(e.target.value))}
              />
            </div>
          )}

          <div className="output-area">
            {ascii ? (
              <pre className="ascii-output">{ascii}</pre>
            ) : (
              <div className="placeholder-output">
                <div className="output-symbol">⌘</div>
                <h3>Waiting for an image</h3>
                <p>Upload an image above to get started.</p>
              </div>
            )}
          </div>

          {ascii && (
            <div className="action-buttons">
              <button onClick={copyASCII}>Copy ASCII</button>
              <button onClick={downloadASCII}>Download TXT</button>
            </div>
          )}

          <div className="bottom-note">
            <span>✦</span>
            Your images are processed locally. Nothing is uploaded to a server.
          </div>
        </section>

        <footer>
          <span>ASCII Studio © 2026</span>
          <span>Made for creative minds.</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
