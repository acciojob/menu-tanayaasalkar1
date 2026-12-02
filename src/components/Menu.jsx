import React, { useState } from 'react';

function Menu({ menus }) {

    const [filteredMenu, setFilteredMenu] = useState(menus);

    function breakfast() {
        setFilteredMenu(
            menus.filter((menu) => menu.category === "Breakfast")
        );
    }

    function lunch() {
        setFilteredMenu(
            menus.filter((menu) => menu.category === "Lunch")
        );
    }

    function shakes() {
        setFilteredMenu(
            menus.filter((menu) => menu.category === "Shakes")
        );
    }

    function allMenu() {
        setFilteredMenu(menus);
    }

    return (
        <>
            <button onClick={allMenu}>All</button>

            <button onClick={breakfast} id="filter-btn-1">
                Breakfast
            </button>

            <button onClick={lunch} id="filter-btn-2">
                Lunch
            </button>

            <button onClick={shakes} id="filter-btn-3">
                Shakes
            </button>

            {
                filteredMenu.map((menu) => (
                    <div
                        key={menu.id}
                        data-test-id={`menu-item-${menu.category.toLowerCase()}`}
                    >
                        <h4>{menu.name}</h4>

                        <p>{menu.category}</p>

                        <small>Rs. {menu.price}</small>

                        <img
                            src={menu.img}
                            alt={menu.name}
                        />
                    </div>
                ))
            }
        </>
    );
}

export default Menu;
