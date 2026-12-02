import React, { useState } from 'react';
import Menu from './Menu';
import '.styles/App.css'

const breakfast = [
    {
        id: 1,
        name: "Buttermilk Pancakes",
        category: "Breakfast",
        price: 150,
        img: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=500"
    },
    {
        id: 2,
        name: "Classic Omelette",
        category: "Breakfast",
        price: 120,
        img: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=500"
    },
    {
        id: 3,
        name: "Avocado Toast",
        category: "Breakfast",
        price: 180,
        img: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=500"
    }
];

const lunch = [
    {
        id: 4,
        name: "Grilled Chicken",
        category: "Lunch",
        price: 250,
        img: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=500"
    },
    {
        id: 5,
        name: "Veggie Burger",
        category: "Lunch",
        price: 180,
        img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500"
    },
    {
        id: 6,
        name: "Margherita Pizza",
        category: "Lunch",
        price: 220,
        img: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=500"
    }
];

const shakes = [
    {
        id: 7,
        name: "Chocolate Shake",
        category: "Shakes",
        price: 130,
        img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500"
    },
    {
        id: 8,
        name: "Strawberry Shake",
        category: "Shakes",
        price: 140,
        img: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=500"
    },
    {
        id: 9,
        name: "Vanilla Shake",
        category: "Shakes",
        price: 120,
        img: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=500"
    }
];

function App() {

    const [menus, setMenus] = useState([
        ...breakfast,
        ...lunch,
        ...shakes
    ]);

    return (
        <div id="main">
            <Menu menus={menus} />
        </div>
    );
}

export default App;
