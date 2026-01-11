import { useState } from 'react';
import PizzaCard from '../components/PizzaCard';
import Footer from '../components/Footer';
import './Menu.css';

import margheritaImg from '../assets/images/margherita.png';
import pepperoniImg from '../assets/images/pepperoni.png';
import veggieImg from '../assets/images/veggie.png';
import bbqChickenImg from '../assets/images/bbq-chicken.png';

const allPizzas = [
    {
        name: 'Margherita',
        description: 'Classic pizza with fresh mozzarella, tomatoes, and basil',
        image: margheritaImg,
        category: 'vegetarian',
    },
    {
        name: 'Pepperoni',
        description: 'Loaded with pepperoni slices and melted cheese',
        image: pepperoniImg,
        category: 'meat',
    },
    {
        name: 'Veggie Supreme',
        description: 'Fresh vegetables with bell peppers, mushrooms, and olives',
        image: veggieImg,
        category: 'vegetarian',
    },
    {
        name: 'BBQ Chicken',
        description: 'Grilled chicken with BBQ sauce and red onions',
        image: bbqChickenImg,
        category: 'chicken',
    },
    {
        name: 'Hawaiian',
        description: 'Ham and pineapple with mozzarella cheese',
        image: margheritaImg,
        category: 'meat',
    },
    {
        name: 'Meat Lovers',
        description: 'Pepperoni, sausage, bacon, and ham',
        image: pepperoniImg,
        category: 'meat',
    },
];

const Menu = () => {
    const [filter, setFilter] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');

    const filteredPizzas = allPizzas.filter((pizza) => {
        const matchesFilter = filter === 'all' || pizza.category === filter;
        const matchesSearch = pizza.name.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    return (
        <div className="menu-page">
            <div className="menu-header">
                <div className="container">
                    <h1 className="page-title slide-down">Our Menu</h1>
                    <p className="page-description slide-down">
                        Explore our delicious selection of handcrafted pizzas
                    </p>

                    <div className="menu-controls slide-up">
                        <div className="search-box">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="11" cy="11" r="8" />
                                <path d="m21 21-4.35-4.35" />
                            </svg>
                            <input
                                type="text"
                                placeholder="Search pizzas..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="search-input"
                            />
                        </div>

                        <div className="filter-buttons">
                            <button
                                className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                                onClick={() => setFilter('all')}
                            >
                                All
                            </button>
                            <button
                                className={`filter-btn ${filter === 'vegetarian' ? 'active' : ''}`}
                                onClick={() => setFilter('vegetarian')}
                            >
                                Vegetarian
                            </button>
                            <button
                                className={`filter-btn ${filter === 'meat' ? 'active' : ''}`}
                                onClick={() => setFilter('meat')}
                            >
                                Meat
                            </button>
                            <button
                                className={`filter-btn ${filter === 'chicken' ? 'active' : ''}`}
                                onClick={() => setFilter('chicken')}
                            >
                                Chicken
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <section className="menu-content">
                <div className="container">
                    {filteredPizzas.length > 0 ? (
                        <div className="pizza-grid">
                            {filteredPizzas.map((pizza, index) => (
                                <div key={pizza.name} style={{ animationDelay: `${index * 0.1}s` }}>
                                    <PizzaCard pizza={pizza} />
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="no-results">
                            <h3>No pizzas found</h3>
                            <p>Try adjusting your search or filter</p>
                        </div>
                    )}
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Menu;
