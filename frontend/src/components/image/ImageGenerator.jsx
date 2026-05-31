import { useState } from "react";
import api from "../../api/api";
import Loader from "../shared/Loader";

function ImageGenerator() {
  const [prompt, setPrompt] = useState("");
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);

  const generateImage = async () => {
    if (!prompt.trim()) return;

    try {
      setLoading(true);
      const res = await api.post("/api/images", {
        prompt,
        quality: "hd",
        n: 4,
        width: 1024,
        height: 1024,
      });
      setImages(res.data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>AI Image Generator</h2>

      <input
        type="text"
        placeholder="Describe image..."
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
      />

      <button className="primary-btn" onClick={generateImage}>
        Generate Images
      </button>

      {loading && <Loader />}

      <div className="image-grid">
        {images.map((url, index) => (
          <img
            key={index}
            src={url}
            alt={`Generated ${index}`}
            className="generated-image"
          />
        ))}
      </div>
    </div>
  );
}

export default ImageGenerator;