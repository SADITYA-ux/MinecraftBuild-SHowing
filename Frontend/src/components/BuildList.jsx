import { useState, useEffect } from 'react';
import { getBuilds } from '../services/api';
import '../styles/BuildList.css';

function BuildList() {
    const [builds, setBuilds] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadBuilds();
    }, []);

    async function loadBuilds() {
        const data = await getBuilds();
        setBuilds(data);
        setLoading(false);
    }

    if (loading) return <div className="loading">Loading builds...</div>;

    return (
        <div className="build-container">
            {builds.map(build => (
                <div key={build._id} className="build-card">
                    <img
                        src={`http://localhost:5000${build.imageUrl}`}
                        alt={build.title}
                        className="build-image"
                    />
                    <h3>{build.title}</h3>
                    <p>{build.description}</p>
                    <span className="build-category">
                        {build.category}
                    </span>
                    <div className="build-author">
                        By: {build.author?.username || 'Unknown'}
                    </div>
                </div>
            ))}
        </div>
    );
}

export default BuildList;