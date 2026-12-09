/**
 * Shared Food Image & Restaurant Metadata Enricher
 * Ensures every dish returned by Express APIs carries its verified local dish photo,
 * restaurant name, and consistent pricing.
 */

const FOOD_METADATA = {
    "Steamed Idli with Sambar": {
        image: "images/foods/idli-sambar.jpg",
        restaurant_name: "Dakshin Tiffin House",
        price: 90
    },
    "Crispy Masala Dosa": {
        image: "images/foods/masala-dosa.jpg",
        restaurant_name: "Udupi Sagar Kitchen",
        price: 120
    },
    "Vegetable Oats Upma": {
        image: "images/foods/oats-upma.jpg",
        restaurant_name: "GreenBowl Nutri Kitchen",
        price: 110
    },
    "Veg Pongal": {
        image: "images/foods/ven-pongal.jpg",
        restaurant_name: "Dakshin Tiffin House",
        price: 100
    },
    "Poha with Roasted Peanuts": {
        image: "images/foods/poha-peanuts.jpg",
        restaurant_name: "Indori Zaika Cafe",
        price: 80
    },
    "Sprouted Moong Salad": {
        image: "images/foods/moong-sprout-salad.jpg",
        restaurant_name: "GreenBowl Nutri Kitchen",
        price: 95
    },
    "Punjabi Rajma Masala with Brown Rice": {
        image: "images/foods/rajma-chawal.jpg",
        restaurant_name: "Punjab Rasoi & Dhaba",
        price: 180
    },
    "Classic Chana Masala with Whole Wheat Chapati": {
        image: "images/foods/chana-masala.jpg",
        restaurant_name: "Saffron Spice Kitchen",
        price: 160
    },
    "Palak Paneer with Whole Wheat Roti": {
        image: "images/foods/palak-paneer.jpg",
        restaurant_name: "Punjab Rasoi & Dhaba",
        price: 210
    },
    "Tofu Vegetable Stir Fry": {
        image: "images/foods/tofu-stir-fry.jpg",
        restaurant_name: "FitFuel Bistro",
        price: 230
    },
    "Grilled Chicken Breast with Quinoa": {
        image: "images/foods/grilled-chicken-quinoa.jpg",
        restaurant_name: "FitFuel Bistro",
        price: 290
    },
    "Steamed Fish Curry with Brown Rice": {
        image: "images/foods/fish-curry-rice.jpg",
        restaurant_name: "Coastal Spice Grill",
        price: 270
    },
    "Boiled Eggs (2 whole eggs)": {
        image: "images/foods/boiled-eggs.jpg",
        restaurant_name: "Protein Bar Express",
        price: 60
    },
    "Greek Yogurt Berry Parfait": {
        image: "images/foods/yogurt-berry-parfait.jpg",
        restaurant_name: "NutriCrunch Cafe",
        price: 150
    },
    "Fresh Crisp Apple": {
        image: "images/foods/fresh-apple.jpg",
        restaurant_name: "Orchard Fresh Market",
        price: 50
    },
    "Ripe Yellow Banana": {
        image: "images/foods/ripe-banana.jpg",
        restaurant_name: "Orchard Fresh Market",
        price: 30
    },
    "Fresh Papaya Cubes": {
        image: "images/foods/fresh-papaya.jpg",
        restaurant_name: "Orchard Fresh Market",
        price: 70
    },
    "Steamed Broccoli Florets": {
        image: "images/foods/steamed-broccoli.jpg",
        restaurant_name: "GreenBowl Nutri Kitchen",
        price: 130
    },
    "Fresh Spinach Salad with Flaxseeds": {
        image: "images/foods/spinach-salad.jpg",
        restaurant_name: "GreenBowl Nutri Kitchen",
        price: 140
    },
    "Roasted Chickpeas (Chana)": {
        image: "images/foods/roasted-chickpeas.jpg",
        restaurant_name: "NutriCrunch Cafe",
        price: 75
    },
    "Mixed Almonds and Walnuts": {
        image: "images/foods/mixed-nuts.jpg",
        restaurant_name: "NutriCrunch Cafe",
        price: 160
    },
    "Dal Tadka with Steamed Basmati Rice": {
        image: "images/foods/dal-tadka-rice.jpg",
        restaurant_name: "Saffron Spice Kitchen",
        price: 150
    },
    "Vegetable Pulav with Cucumber Raita": {
        image: "images/foods/veg-pulav.jpg",
        restaurant_name: "Royal Biryani & Spice",
        price: 170
    },
    "Juicy Sweet Orange": {
        image: "images/foods/sweet-orange.jpg",
        restaurant_name: "Orchard Fresh Market",
        price: 45
    },
    "Crispy Cucumber Salad": {
        image: "images/foods/cucumber-salad.jpg",
        restaurant_name: "GreenBowl Nutri Kitchen",
        price: 40
    },
    "Avocado & Quinoa Power Bowl": {
        image: "images/foods/avocado-quinoa-bowl.jpg",
        restaurant_name: "GreenBowl Nutri Kitchen",
        price: 240
    },
    "Grilled Mediterranean Salmon": {
        image: "images/foods/grilled-salmon.jpg",
        restaurant_name: "Coastal Spice Grill",
        price: 380
    },
    "Keto Paneer Tikka Skewers": {
        image: "images/foods/paneer-tikka.jpg",
        restaurant_name: "Royal Tandoor & Curry",
        price: 220
    },
    "Chia Berry Antioxidant Pudding": {
        image: "images/foods/chia-berry-pudding.jpg",
        restaurant_name: "NutriCrunch Cafe",
        price: 160
    },
    "Hyderabadi Chicken Dum Biryani (Lite)": {
        image: "images/foods/chicken-biryani.jpg",
        restaurant_name: "Royal Biryani & Spice",
        price: 260
    },
    "Tandoori Chicken Tikka Skewers": {
        image: "images/foods/tandoori-chicken-tikka.jpg",
        restaurant_name: "Royal Tandoor & Curry",
        price: 250
    },
    "Egg Bhurji with Whole Wheat Roti": {
        image: "images/foods/egg-bhurji.jpg",
        restaurant_name: "Punjab Rasoi & Dhaba",
        price: 130
    },
    "Garlic Butter Prawns with Herbs": {
        image: "images/foods/garlic-prawns.jpg",
        restaurant_name: "Coastal Spice Grill",
        price: 340
    },
    "Pepper Chicken Roast Bowl": {
        image: "images/foods/pepper-chicken.jpg",
        restaurant_name: "Dakshin Tiffin House",
        price: 240
    },
    "Grilled Chicken Caesar Salad": {
        image: "images/foods/chicken-caesar-salad.jpg",
        restaurant_name: "FitFuel Bistro",
        price: 230
    }
};

function enrichFood(food) {
    if (!food) return food;
    const plain = typeof food.toObject === 'function' ? food.toObject() : { ...food };
    const meta = FOOD_METADATA[plain.name];
    return {
        ...plain,
        image: (meta && meta.image) || plain.image || "images/foods/avocado-quinoa-bowl.jpg",
        restaurant_name: plain.restaurant_name || (meta && meta.restaurant_name) || "NutriRoute Kitchen",
        price: plain.price || (meta && meta.price) || 150
    };
}

function enrichFoods(foods) {
    return Array.isArray(foods) ? foods.map(enrichFood) : [];
}

function enrichRecommendationList(recommendations) {
    if (!Array.isArray(recommendations)) return [];
    return recommendations.map(rec => ({
        ...rec,
        food: rec.food ? enrichFood(rec.food) : rec.food
    }));
}

module.exports = {
    FOOD_METADATA,
    enrichFood,
    enrichFoods,
    enrichRecommendationList
};
