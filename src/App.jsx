import React, { useState, useEffect } from 'react'
import { Settings, Key, Save, Check } from 'lucide-react'
import './App.css'

const Popup = () => {
  const [apiKey, setApiKey] = useState('')
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    chrome.storage.local.get(["apiKey"], (result) => {
      if (result.apiKey) {
        setSaved(true);
      }
    });
  }, []);

  const handleChange = (event) => {
    setApiKey(event.target.value);
  };

  const saveApiKey = () => {
    if (apiKey.trim() === "") {
      setMessage("Please enter a valid API key.");
      return;
    }

    chrome.storage.local.set({ apiKey }, () => {
      setMessage("API Key saved successfully! 🎉");
    });
  };

  return (
    <div className="popup-container">
      <div className="popup-header">
        <Settings className="icon" />
        <h2>Gmail AI Assistant</h2>
      </div>

      <div className="popup-content">
        <div className="input-group">
          <label htmlFor="apiKey">
            <Key className="icon" />
            Groq API Key
          </label>
          <input
            id="apiKey"
            type="password"
            value={apiKey}
            onChange={(e) => handleChange(e)}
            placeholder="Enter your Groq API key"
          />
          <button 
            onClick={saveApiKey}
            className={`save-btn ${saved ? 'saved' : ''}`}
            disabled={!apiKey.trim()}
          >
            {saved ? <Check className="icon" /> : <Save className="icon" />}
            {saved ? 'Saved!' : 'Save'}
          </button>
        </div>
        
        <div className="info">
          <p>Get your API key from <a href="https://console.groq.com/" target="_blank" rel="noopener noreferrer">Groq Console</a></p>
        </div>
      </div>
    </div>
  )
}

export default Popup