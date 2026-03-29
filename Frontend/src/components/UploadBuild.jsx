import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createBuild } from '../services/api';
import "../styles/UploadBuild.css";

export default function UploadForm() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: 'house'
    });
    const [image, setImage] = useState(null);
    const [message, setMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        const data = new FormData();
        data.append('title', formData.title);
        data.append('description', formData.description);
        data.append('category', formData.category);
        data.append('image', image);

        try {
            await createBuild(data);
            setMessage('Build uploaded successfully!');
            setTimeout(() => navigate('/'), 2000);
        } catch (err) {
            setMessage('Error uploading build');
        }
    };

    return (
        <form className="upload-form" onSubmit={handleSubmit}>
            <h2 className="form-title">Upload Your Build</h2>
            
            <input
                type="text"
                placeholder="Build Title"
                className="form-input"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                required
            />
            
            <textarea
                placeholder="Description"
                className="form-textarea"
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                required
            />
            
            <select
                className="form-select"
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
            >
                <option value="house">House</option>
                <option value="farm">Farm</option>
                <option value="redstone">Redstone</option>
            </select>
            
            <input
                type="file"
                className="form-file-input"
                onChange={(e) => setImage(e.target.files[0])}
                accept="image/*"
                required
            />
            
            <button type="submit" className="submit-button">
                Upload Build
            </button>
            
            {message && (
                <p className={`message ${message.includes('success') ? 'message-success' : 'message-error'}`}>
                    {message}
                </p>
            )}
        </form>
    );
}
