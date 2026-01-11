import Hero from '../components/Hero';
import PizzaCard from '../components/PizzaCard';
import Footer from '../components/Footer';
import './Home.css';

// Pizza data
import margheritaImg from '../assets/images/margherita.png';
import pepperoniImg from '../assets/images/pepperoni.png';
import veggieImg from '../assets/images/veggie.png';
import bbqChickenImg from '../assets/images/bbq-chicken.png';

const featuredPizzas = [
    {
        name: 'Margherita',
        description: 'Classic pizza with fresh mozzarella, tomatoes, and basil',
        image: margheritaImg,
    },
    {
        name: 'Pepperoni',
        description: 'Loaded with pepperoni slices and melted cheese',
        image: pepperoniImg,
    },
    {
        name: 'Veggie Supreme',
        description: 'Fresh vegetables with bell peppers, mushrooms, and olives',
        image: veggieImg,
    },
    {
        name: 'BBQ Chicken',
        description: 'Grilled chicken with BBQ sauce and red onions',
        image: bbqChickenImg,
    },
];

const Home = () => {
    return (
        <div className="home-page">
            <Hero />

            <section className="featured-section">
                <div className="container">
                    <div className="section-header slide-up">
                        <h2 className="section-title">Featured Pizzas</h2>
                        <p className="section-description">
                            Check out our most popular pizzas, loved by thousands of customers
                        </p>
                    </div>

                    <div className="pizza-grid">
                        {featuredPizzas.map((pizza, index) => (
                            <div key={pizza.name} style={{ animationDelay: `${index * 0.1}s` }}>
                                <PizzaCard pizza={pizza} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Home;
