import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { FacebookShareButton, TwitterShareButton, EmailShareButton } from 'react-share';
import { FacebookIcon, TwitterIcon, EmailIcon } from 'react-share';
import { getFertilizationRecommendation } from '../ai.js';

export default function RecommendationForm() {
    const [plantType, setPlantType] = useState('');
    const [soilConditions, setSoilConditions] = useState('');
    const [recommendation, setRecommendation] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleGetRecommendation = async (e) => {
        e.preventDefault();

        if (!plantType || !soilConditions) {
            setError('Please fill in both fields.');
            return;
        }

        setIsLoading(true);
        setError('');

        try {
            const recommendationMarkdown = await getFertilizationRecommendation(plantType, soilConditions);
            setRecommendation(recommendationMarkdown);
        } catch (err) {
            setError('Failed to fetch recommendation. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleClearForm = () => {
        setPlantType('');
        setSoilConditions('');
        setRecommendation('');
        setError('');
    };

    return (
        <form onSubmit={handleGetRecommendation} className="fertilization-form">
            <div className="form-group">
                <label htmlFor="plantType">Plant Type</label>
                <input
                    type="text"
                    id="plantType"
                    placeholder="Enter plant type (e.g., Tomato)"
                    value={plantType}
                    onChange={(e) => setPlantType(e.target.value)}
                />
            </div>

            <div className="form-group">
                <label htmlFor="soilConditions">Soil Conditions</label>
                <input
                    type="text"
                    id="soilConditions"
                    placeholder="Enter soil conditions (e.g., Clay)"
                    value={soilConditions}
                    onChange={(e) => setSoilConditions(e.target.value)}
                />
            </div>

            <div className="form-buttons">
                <button type="submit" disabled={isLoading}>
                    {isLoading ? (
                        <div className="button-content">
                            <div className="spinner"></div>
                            <span>Loading...</span>
                        </div>
                    ) : (
                        'Get Recommendation'
                    )}
                </button>
                <button type="button" onClick={handleClearForm} className="clear-button">
                    Clear
                </button>
            </div>

            {error && <p className="error-text">{error}</p>}

            {recommendation && (
                <div className="recommendation-container">
                    <h3>Fertilization Recommendation:</h3>
                    <ReactMarkdown>{recommendation}</ReactMarkdown>
                    <div className="share-buttons">
                        <FacebookShareButton url={window.location.href} quote={recommendation}>
                            <FacebookIcon size={32} round />
                        </FacebookShareButton>
                        <TwitterShareButton url={window.location.href} title={recommendation}>
                            <TwitterIcon size={32} round />
                        </TwitterShareButton>
                        <EmailShareButton url={window.location.href} subject="Fertilization Recommendation" body={recommendation}>
                            <EmailIcon size={32} round />
                        </EmailShareButton>
                    </div>
                </div>
            )}
        </form>
    );
}