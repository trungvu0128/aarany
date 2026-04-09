import React, { useState, useRef } from 'react';
import { FaCloudUploadAlt, FaMagic, FaDownload } from 'react-icons/fa';

const API_URL = 'https://meme-generator.trungvudev.xyz/api/generate';
const API_KEY = '8fc43ac7-d52e-494a-92a5-56853287c348';
const MASCOT_URL = 'https://cdn.dexscreener.com/cms/images/ZCIbJSHYTmNoGydd?width=800&height=800&quality=95&format=auto';

const SUGGESTIONS = [
  'Aarany Lioness in golden armor',
  'Aarany in interstellar space',
  'Cyberpunk style Aarany',
  'Aarany meditating under a tree',
  'Anime style Aarany'
];

const PfpGenerator = () => {
  const [uploadedImage, setUploadedImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(MASCOT_URL);
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [resultUrl, setResultUrl] = useState(null);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUploadedImage(file);
      setPreviewUrl(URL.createObjectURL(file));
      setResultUrl(null);
    }
  };

  const [debug, setDebug] = useState(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return setError('Please enter a description!');

    setIsGenerating(true);
    setError(null);
    setResultUrl(null);
    setDebug(null);

    try {
      const formData = new FormData();
      formData.append('prompt', prompt.trim());

      if (uploadedImage) {
        // User uploaded a file — send as binary
        formData.append('image', uploadedImage, uploadedImage.name);
        setDebug(`Sending file: ${uploadedImage.name} (${uploadedImage.size} bytes)`);
      } else {
        // No upload — send Dexscreener mascot URL directly
        formData.append('image', MASCOT_URL);
        setDebug(`Sending URL: ${MASCOT_URL}`);
      }

      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'X-API-KEY': API_KEY },
        body: formData,
      });

      setDebug(prev => `${prev} | Status: ${res.status} ${res.statusText}`);

      if (!res.ok) {
        const text = await res.text().catch(() => '');
        throw new Error(`API Error ${res.status}: ${text || res.statusText}`);
      }

      const blob = await res.blob();
      if (blob.size === 0) throw new Error('Received empty response from API');
      setResultUrl(URL.createObjectURL(blob));
    } catch (err) {
      console.error('[PfpGenerator]', err);
      setError(err.message || 'Failed to generate. Try again.');
    } finally {
      setIsGenerating(false);
    }
  };



  return (
    <section id="pfp" style={{ padding: '100px 0', backgroundColor: 'var(--bg-page)' }}>
      <div className="container">
        <h2 style={{ fontSize: '4rem', marginBottom: '60px', textAlign: 'center' }}>AI PFP GENERATOR</h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(300px, 400px) 1fr',
          gap: '50px',
          alignItems: 'start'
        }}>
          <div className="card-nb" style={{ textAlign: 'center' }}>
            <div 
              onClick={() => fileInputRef.current.click()}
              style={{
                width: '100%',
                aspectRatio: '1',
                backgroundColor: '#eee',
                border: '3px dashed var(--border)',
                marginBottom: '20px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                overflow: 'hidden'
              }}
            >
              {resultUrl ? (
                <img src={resultUrl} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="Result" />
              ) : (
                <>
                  <img src={previewUrl} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="Preview" />
                  {!uploadedImage && <div style={{ position: 'absolute', background: 'rgba(255,255,255,0.8)', padding: '10px' }}>
                    <FaCloudUploadAlt /> Upload Image
                  </div>}
                </>
              )}
            </div>
            <input type="file" ref={fileInputRef} hidden onChange={handleFileChange} accept="image/*" />
            
            {resultUrl && (
              <a href={resultUrl} download="aarany-pfp.png" className="btn-nb" style={{ width: '100%', background: 'var(--accent2)', color: 'white' }}>
                <FaDownload /> DOWNLOAD
              </a>
            )}
          </div>

          <div className="card-nb" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h3 style={{ fontSize: '1.5rem' }}>Describe your PFP</h3>
            <textarea 
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g. Aarany wearing a golden crown..."
              style={{
                width: '100%',
                height: '150px',
                padding: '15px',
                border: '3px solid var(--border)',
                fontFamily: 'inherit',
                fontSize: '1.1rem'
              }}
            />
            
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {SUGGESTIONS.map((s, i) => (
                <button key={i} onClick={() => setPrompt(s)} style={{
                  padding: '5px 12px',
                  border: '2px solid var(--border)',
                  background: 'none',
                  cursor: 'pointer',
                  fontSize: '0.9rem',
                  fontFamily: 'inherit'
                }}>
                  {s}
                </button>
              ))}
            </div>

            {error && <p style={{ color: 'red', fontSize: '0.9rem', wordBreak: 'break-word' }}>{error}</p>}
            {debug && <p style={{ color: '#555', fontSize: '0.75rem', fontFamily: 'monospace', background: '#f5f5f5', padding: '8px', border: '1px solid #ccc', lineHeight: '1.4', wordBreak: 'break-word' }}>🔍 {debug}</p>}

            <button 
              onClick={handleGenerate} 
              disabled={isGenerating}
              className="btn-nb" 
              style={{ alignSelf: 'start', opacity: isGenerating ? 0.7 : 1 }}
            >
              <FaMagic /> {isGenerating ? 'MAGIC IN PROGRESS...' : 'GENERATE'}
            </button>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          #pfp .container > div { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
};

export default PfpGenerator;
