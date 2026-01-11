import { Link } from 'react-router-dom';
import './Hero.css';
import heroImage from '../assets/images/hero-pizza.png';

const Hero = () => {
    return (
        <section className="hero">
            <div className="hero-background"></div>
            <div className="container">
                <div className="hero-content">
                    <div className="hero-text slide-up">
                        <h1 className="hero-title">
                            Hot & Fresh
                            <br />
                            <span className="gradient-text">Pizza Delivered</span>
                        </h1>
                        <p className="hero-description">
                            Craving something delicious? Order your favorite pizza and get it delivered hot and fresh to your doorstep in minutes!
                        </p>
                        <div className="hero-buttons">
                            <Link to="/menu" className="btn btn-primary btn-lg">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <circle cx="12" cy="12" r="10" />
                                    <path d="M12 6v6l4 2" />
                                </svg>
                                Order Now
                            </Link>
                            <Link to="/menu" className="btn btn-secondary btn-lg">
                                View Menu
                            </Link>
                        </div>
                    </div>
                    <div className="hero-image slide-in-right">
                        <div className="image-wrapper">
                            <img src={heroImage} alt="Delicious Pizza" className="floating" />
                            <div className="glow-effect"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
