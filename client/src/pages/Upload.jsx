import React, { useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

const Upload = () => {
  const [file, setFile] = useState(null);
  const [uploadedUrl, setUploadedUrl] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const submitHandler = async (e) => {
    e.preventDefault();
    if (!file) {
      setMessage('Please select a file');
      return;
    }

    const formData = new FormData();
    formData.append('image', file);
    setLoading(true);
    setMessage('');

    try {
      const config = {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      };

      const { data } = await axios.post(`${import.meta.env.VITE_API_URL}/api/upload`, formData, config);
      setUploadedUrl(data.url);
      setMessage('File Uploaded Successfully!');
      setLoading(false);
    } catch (error) {
      console.error(error);
      setMessage('Error uploading file');
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(uploadedUrl);
    setMessage('URL Copied to Clipboard!');
  };

  return (
    <div className="bg-accent min-h-screen pt-24 pb-12 px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-xl border border-gray-100"
      >
        <h1 className="text-3xl font-bold text-primary mb-6 text-center">Image Upload Manager</h1>

        <AnimatePresence>
          {message && (
            <motion.div
              initial={{ opacity: 0, y: -10, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -10, height: 0 }}
              className={`p-4 rounded-lg mb-6 text-center font-medium ${message.includes('Error') ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'
                }`}
            >
              {message}
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={submitHandler} className="space-y-6">
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-secondary transition-colors cursor-pointer relative group"
          >
            <input
              type="file"
              onChange={(e) => setFile(e.target.files[0])}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            />
            <div className="space-y-2 group-hover:scale-105 transition-transform duration-300">
              <div className="text-4xl text-gray-400 group-hover:text-secondary transition-colors">📁</div>
              <p className="text-gray-500 font-medium group-hover:text-primary transition-colors">
                {file ? file.name : 'Click to select or drag an image here'}
              </p>
              <p className="text-xs text-gray-400">JPG, PNG, WEBP, SVG (Max 5MB)</p>
            </div>
          </motion.div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={loading}
            className={`w-full py-3 px-6 rounded-lg text-white font-bold transition-all ${loading
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-primary hover:bg-secondary shadow-lg hover:shadow-xl'
              }`}
          >
            {loading ? 'Uploading...' : 'Upload Image'}
          </motion.button>
        </form>

        <AnimatePresence>
          {uploadedUrl && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="mt-8 pt-8 border-t border-gray-100"
            >
              <h3 className="text-lg font-bold text-gray-700 mb-4">Uploaded Image</h3>
              <div className="bg-gray-50 p-4 rounded-lg flex items-center justify-between mb-4 border border-gray-200">
                <code className="text-sm text-primary break-all">{uploadedUrl}</code>
                <button
                  onClick={copyToClipboard}
                  className="ml-4 text-xs bg-white border border-gray-300 px-3 py-1 rounded hover:bg-gray-50 text-gray-600 font-medium hover:text-secondary transition-colors"
                >
                  Copy URL
                </button>
              </div>
              <div className="rounded-lg overflow-hidden border border-gray-200 shadow-sm">
                <img src={uploadedUrl} alt="Uploaded" className="w-full h-auto object-contain max-h-64 bg-gray-100" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default Upload;
