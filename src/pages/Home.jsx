import RecommendationForm from '../components/RecommendationForm';

export default function Home() {
    return (
        <>
            <section className="hero-section">
                <div className="hero-content">
                    <h1>Welcome to Smart Fertilization</h1>
                    <p>Get AI-powered fertilization recommendations for your plants.</p>
                </div>
            </section>

            <div className="form-section">
                <RecommendationForm />
            </div>
        </>
    );
}