const locations = [
    {
        id: 1,
        name: "The Purple Lotus",
        images: [
            "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            "https://t3.ftcdn.net/jpg/03/24/73/92/360_F_324739203_keeq8udvv0P2h1MLYJ0GLSlTBagoXS48.jpg",
            "https://plus.unsplash.com/premium_photo-1661883237884-263e8de8869b?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cmVzdGF1cmFudHN8ZW58MHx8MHx8fDA%3D"
        ],
        price: "$$$",
        rating: 4.5, // Added rating
        description: "Nestled amidst the shimmering glass facades and vibrant energy of Orchard Road, The Purple Lotus offers an exclusive escape from the bustling city below. Ascend to its elegant perch at 123 Orchard Road, where the subtle glow of its sign beckons those seeking a sophisticated culinary journey. Within, a serene ambiance awaits, promising an evening of refined Asian fusion amidst an environment as meticulously crafted as its cuisine. Expect innovative dishes that beautifully blend traditional flavors with modern techniques, perfect for a special occasion or an intimate dinner.",
        tags: ["Asian Fusion", "Fine Dining"],
        contact: "+65 6234 5678",
        address: "123 Orchard Road"
    },
    {
        id: 2,
        name: "Hawker's Delight",
        images: ["https://images.unsplash.com/photo-1504674900247-0877df9cc836"],
        price: "$",
        rating: 4.2, // Added rating
        description: "A bustling hub of local flavors, Hawker's Delight offers an authentic Singaporean culinary experience. From sizzling satay to aromatic laksa, every stall serves up traditional dishes prepared with generations-old recipes. It's a vibrant, no-frills spot where you can truly immerse yourself in the local food scene and enjoy incredibly affordable, delicious meals. Perfect for a quick lunch or a casual dinner with friends.",
        tags: ["Local", "Hawker", "Affordable"],
        contact: "+65 9876 5432",
        address: "45 Chinatown Complex"
    },
    {
        id: 3,
        name: "Garden Greens",
        images: ["https://images.unsplash.com/photo-1481833761820-0509d3217039"],
        price: "$$",
        rating: 4.0, // Added rating
        description: "Plant-based paradise with organic ingredients. This charming eatery focuses on fresh, seasonal produce to create wholesome and delicious vegetarian and vegan meals. Their menu features vibrant salads, hearty grain bowls, and inventive plant-based burgers that even meat-eaters will love. A perfect spot for a healthy and guilt-free dining experience.",
        tags: ["Vegetarian", "Healthy", "Cafe"],
        contact: "+65 6789 0123",
        address: "78 Dempsey Road"
    },
    {
        id: 4,
        name: "The Spice Route",
        images: [
            "https://images.squarespace-cdn.com/content/v1/612d4825ee7c3b7ba3e215b7/1667458982443-N6XGU1PU7335QEMVUP7M/Delicious+food.png",
            "https://www.blueosa.com/wp-content/uploads/2020/01/the-best-top-10-indian-dishes.jpg"
        ],
        price: "$$$",
        rating: 4.7, // Added rating
        description: "Embark on a culinary journey through India with The Spice Route. This restaurant offers authentic Indian cuisine with a modern twist, showcasing vibrant spices and rich, aromatic flavors. From classic curries to tandoor-grilled specialties, each dish is a masterpiece. The elegant decor and attentive service make it ideal for both casual dining and special celebrations.",
        tags: ["Indian", "Spicy", "Casual Dining"],
        contact: "+65 6543 2109",
        address: "10 Bayfront Avenue"
    },
    {
        id: 5,
        name: "Café Lumière",
        images: ["https://www.so-france.sg/wp-content/uploads/2021/10/Restaurant-3.jpg"],
        price: "$$",
        rating: 4.1, // Added rating
        description: "A charming French bistro serving classic dishes and fine wines. Café Lumière transports you to the streets of Paris with its cozy ambiance and traditional French fare. Enjoy perfectly cooked steak frites, rich coq au vin, or delicate crêpes. It's a delightful spot for a romantic dinner or a leisurely brunch.",
        tags: ["French", "Bistro", "Romantic"],
        contact: "+65 6210 9876",
        address: "22 Ann Siang Hill"
    },
    {
        id: 6,
        name: "Ocean's Catch",
        images: [
            "https://lh6.googleusercontent.com/proxy/hZaegcdRxK8tYdPAw5MiR2VjUPW-B6ieCHpl7pjG2ef0H_PAmIzQiOi3or-a8nmLOaoXyToiGuy7pGOvRLVPxV2msFjPXfWz6qZ0e3yxUluMIe3wbw",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqKKRGUKDeANdYq-ARqJo9h5xRZT0FmVKooj8tTILwc5VpooiQ53gxUB5eErbF5YHS6gU&usqp=CAU"
        ],
        price: "$$$$",
        rating: 4.8, // Added rating
        description: "Experience the freshest catches of the day at Ocean's Catch, a premium seafood restaurant boasting stunning waterfront views. Specializing in sustainably sourced seafood, their menu features expertly prepared grilled fish, succulent lobsters, and a raw bar with oysters and ceviche. The sophisticated atmosphere and breathtaking scenery make it an unforgettable dining destination.",
        tags: ["Seafood", "Fine Dining", "View"],
        contact: "+65 6876 5432",
        address: "8 Sentosa Gateway"
    },
    {
        id: 7,
        name: "Pasta Perfection",
        images: ["https://kdvr.com/wp-content/uploads/sites/11/2024/08/Tavernetta-Vail-rendering_2.jpg?w=3000"],
        price: "$$",
        rating: 4.3, // Added rating
        description: "Handmade pasta and authentic Italian sauces in a cozy setting. Pasta Perfection is a hidden gem for lovers of true Italian comfort food. Their daily-made pasta, combined with rich, slow-cooked sauces and fresh ingredients, creates a truly satisfying meal. Don't miss their tiramisu!",
        tags: ["Italian", "Pasta", "Comfort Food"],
        contact: "+65 6321 0987",
        address: "30 Bussorah Street"
    },
    {
        id: 8,
        name: "Burger Haven",
        images: [
            "https://media.timeout.com/images/105861873/750/562/image.jpg",
            "https://images.unsplash.com/photo-1571091718767-18b5b1457add?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG0otby1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        ],
        price: "$",
        rating: 3.9, // Added rating
        description: "Craving a classic? Burger Haven serves up gourmet burgers and crispy fries, perfect for a casual and satisfying meal. Choose from a variety of patty options and customize with your favorite toppings. It's the go-to spot for a quick, delicious, and no-fuss burger fix.",
        tags: ["Burgers", "American", "Fast Casual"],
        contact: "+65 6123 4567",
        address: "50 Circular Road"
    },
    {
        id: 9,
        name: "Sushi Zen",
        images: ["https://s3-ap-northeast-1.amazonaws.com/files.jpneazy.com/restaurants/35432/images/65138482c4f7b.jpeg"],
        price: "$$$",
        rating: 4.6, // Added rating
        description: "Experience the art of Japanese cuisine at Sushi Zen. This restaurant offers exquisite sushi and sashimi, meticulously prepared by master chefs using the freshest ingredients flown in daily. Opt for their omakase experience for a truly unforgettable culinary journey. The minimalist decor provides a serene backdrop for an authentic dining experience.",
        tags: ["Japanese", "Sushi", "Omakase"],
        contact: "+65 6987 6543",
        address: "18 Duxton Hill"
    },
    {
        id: 10,
        name: "The Green Oasis",
        images: ["https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"],
        price: "$$",
        rating: 4.0, // Added rating
        description: "A tranquil cafe offering healthy bowls, smoothies, and light bites. The Green Oasis is your perfect escape for a refreshing and nutritious meal. Their menu is packed with vibrant, wholesome options, from acai bowls to gourmet sandwiches, all made with fresh, locally sourced ingredients. It's a peaceful spot to recharge and enjoy a guilt-free treat.",
        tags: ["Cafe", "Healthy", "Brunch"],
        contact: "+65 6456 7890",
        address: "9A Dempsey Road"
    },
    {
        id: 11,
        name: "Fiery Wok",
        images: [
            "https://sethlui.com/wp-content/uploads/2023/10/Shanghai-Fried-Rice.jpg",
            "https://whattocooktoday.com/wp-content/uploads/2020/10/din-tai-fung-fried-rice-2-500x500.jpg"
        ],
        price: "$",
        rating: 3.8, // Added rating
        description: "Sizzling stir-fries and authentic Chinese comfort food. Fiery Wok delivers quick, flavorful, and satisfying Chinese dishes. Known for their generous portions and customizable spice levels, it's a great choice for a hearty and affordable meal on the go.",
        tags: ["Chinese", "Wok", "Quick Bites"],
        contact: "+65 6789 1234",
        address: "25 Smith Street"
    },
    {
        id: 12,
        name: "The Steakhouse",
        images: [
            "https://popmenucloud.com/cdn-cgi/image/width%3D1200%2Cheight%3D1200%2Cfit%3Dscale-down%2Cformat%3Dauto%2Cquality%3D60/ilmazrxt/153a7096-9b02-40c6-9e0f-bd05e7d9f607.jpg",
            "https://www.papercitymag.com/wp-content/uploads/2023/03/Tomahawk.jpg"
        ],
        price: "$$$$",
        rating: 4.9, // Added rating
        description: "Indulge in the finest cuts of meat, perfectly grilled to your preference, at The Steakhouse. This upscale establishment prides itself on its selection of prime beef, aged to perfection, and an extensive wine list to complement your meal. The sophisticated ambiance and impeccable service make it the ultimate destination for steak connoisseurs and special celebrations.",
        tags: ["Steakhouse", "Meat", "Luxury"],
        contact: "+65 6012 3456",
        address: "1 Fullerton Road"
    },
    {
        id: 13,
        name: "Taco Fiesta",
        images: ["https://media.timeout.com/images/106114193/750/562/image.jpg"],
        price: "$",
        rating: 3.7, // Added rating
        description: "Vibrant Mexican street food, bursting with flavor. Taco Fiesta brings the lively spirit of Mexico to your plate with its authentic tacos, burritos, and quesadillas. Enjoy fresh ingredients, zesty salsas, and a fun, casual atmosphere perfect for a quick and tasty bite.",
        tags: ["Mexican", "Tacos", "Casual"],
        contact: "+65 6555 1122",
        address: "45 Amoy Street"
    },
    {
        id: 14,
        name: "The Brew & Bean",
        images: [
            "https://eatbook.sg/wp-content/uploads/2022/08/well-collective-cafe-ambience.jpg",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfPQt4tr0Hc4yk_R-iW7xntZSnKgNPVHIy97caNRsz8KV-hWYKleAm1MOZIvJ4vmJHp2Q&usqp=CAU"
        ],
        price: "$",
        rating: 4.2, // Added rating
        description: "A cozy coffee shop with artisanal brews and freshly baked pastries. The Brew & Bean is the perfect spot to start your day or enjoy a relaxing afternoon. Their expertly crafted coffees, from rich espressos to creamy lattes, pair perfectly with their selection of croissants, muffins, and cakes. Free Wi-Fi available.",
        tags: ["Cafe", "Coffee", "Pastries"],
        contact: "+65 6234 9988",
        address: "100 Tras Street"
    },
    {
        id: 15,
        name: "Mediterranean Breeze",
        images: [
            "https://media.timeout.com/images/106039691/750/562/image.jpg",
            "https://media.timeout.com/images/105973593/750/562/image.jpg"
        ],
        price: "$$",
        rating: 4.4, // Added rating
        description: "Fresh and flavorful Mediterranean dishes in a relaxed setting. Mediterranean Breeze offers a taste of the sun-drenched coasts with its vibrant salads, grilled meats, and hummus platters. Enjoy healthy and delicious options in a bright and airy atmosphere, perfect for a casual lunch or a light dinner.",
        tags: ["Mediterranean", "Healthy", "Casual"],
        contact: "+65 6777 8899",
        address: "20 Clementi Road"
    },
    {
        id: 16,
        name: "Ramen Alley",
        images: ["https://dei.com.sg/wp-content/uploads/2024/08/Naruto-Inspired-Ramen.png"],
        price: "$",
        rating: 4.1, // Added rating
        description: "Authentic Japanese ramen with rich broths and tender chashu. Ramen Alley is a bustling spot known for its deeply flavorful ramen bowls. Choose from tonkotsu, shoyu, or miso bases, each served with perfectly cooked noodles and generous toppings. It's the ideal comfort food for any day.",
        tags: ["Japanese", "Ramen", "Comfort Food"],
        contact: "+65 6111 2233",
        address: "7 North Bridge Road"
    },
    {
        id: 17,
        name: "The Grand Buffet",
        images: [
            "https://eatbook.sg/wp-content/uploads/2023/05/jen-tanglin-seafood-buffets-singapore.jpg",
            "https://www.aspirantsg.com/wp-content/uploads/2016/09/Basilico-%E2%80%93-Regent-Hotel-Singapore-AspirantSG.jpg",
            "https://www.aspirantsg.com/wp-content/uploads/2016/09/10-at-Claymore-Pan-Pacific-Orchard-AspirantSG-.jpg"
        ],
        price: "$$$",
        rating: 3.9, // Added rating
        description: "An extensive international buffet with live cooking stations. The Grand Buffet offers a vast selection of cuisines from around the world, making it perfect for groups with diverse tastes. Enjoy fresh seafood, carving stations, Asian delights, and a tempting dessert spread. It's a lively and family-friendly dining experience.",
        tags: ["Buffet", "International", "Family Friendly"],
        contact: "+65 6900 1234",
        address: "2 Orchard Turn"
    },
    {
        id: 18,
        name: "Pizza Piazza",
        images: ["https://www.foodrepublic.com/img/gallery/steer-clear-of-these-15-mistakes-when-ordering-italian-cuisine/intro-1709588243.jpg",
            "https://www.thetakeout.com/img/gallery/signs-you-are-at-a-bad-italian-restaurant/the-pizza-crust-is-lackluster-1745532995.jpg"
        ],
        price: "$$",
        rating: 4.0, // Added rating
        description: "Neapolitan-style pizzas baked in a wood-fired oven. Pizza Piazza prides itself on its authentic, thin-crust pizzas with perfectly blistered edges and fresh, high-quality toppings. Their cozy atmosphere and friendly service make it a local favorite for a casual Italian meal.",
        tags: ["Pizza", "Italian", "Casual"],
        contact: "+65 6444 5566",
        address: "12 Upper Thomson Road"
    },
    {
        id: 19,
        name: "The Dim Sum House",
        images: ["https://images.squarespace-cdn.com/content/v1/510dee82e4b0b75977432f4b/1590770184093-EVH1ZGGHFVQZSX54SYCU/Dim+Sum+House%2C+Grand+Opening%2C+Philadelphia"],
        price: "$$",
        rating: 4.3, // Added rating
        description: "Traditional Cantonese dim sum served fresh daily. The Dim Sum House offers a delightful array of steamed, fried, and baked dim sum classics. From delicate har gow to crispy char siew baos, each bite is a taste of authentic Hong Kong-style yum cha. Perfect for a weekend brunch with family and friends.",
        tags: ["Cantonese", "Dim Sum", "Chinese"],
        contact: "+65 6333 4455",
        address: "80 Pagoda Street"
    },
    {
        id: 20,
        name: "Smoothie Bowl Bar",
        images: ["https://files.brocnbells.com/1673785215144.jpeg",
            "https://files.brocnbells.com/business/healthy-eats-project-acai-takashimaya.png"
        ],
        price: "$",
        rating: 4.0, // Added rating
        description: "Customizable smoothie bowls with fresh fruits and superfoods. Smoothie Bowl Bar is your go-to for a healthy and vibrant breakfast or snack. Build your own bowl with a base of acai, spirulina, or pitaya, then load it with fresh fruits, granola, nuts, and drizzles. A refreshing and nutritious treat.",
        tags: ["Healthy", "Smoothie", "Breakfast"],
        contact: "+65 6222 1100",
        address: "1 Tanjong Pagar Plaza"
    },
    {
        id: 21,
        name: "Korean BBQ Master",
        images: [
            "https://citynomads.com/wp-content/uploads/2024/11/KBBQ-spots-in-SG-1-Feature.png",
            "https://images.prestigeonline.com/wp-content/uploads/sites/6/2022/03/07005051/GettyImages-1339768335-1.jpg"
        ],
        price: "$$$",
        rating: 4.6, // Added rating
        description: "Experience the ultimate grilling feast at Korean BBQ Master. They offer premium cuts of marinated meats, cooked right at your table, alongside an extensive array of banchan (side dishes). The lively atmosphere and interactive dining make it a fantastic choice for group gatherings and a fun night out.",
        tags: ["Korean", "BBQ", "Grill"],
        contact: "+65 6888 7777",
        address: "30 Maxwell Road"
    },
    {
        id: 22,
        name: "The Gyoza Spot",
        images: ["https://qul.imgix.net/838e093e-2d0c-4ea1-bea4-1d058235e21d/537797_sld.jpg",
            "https://smittenglutton.wordpress.com/wp-content/uploads/2014/05/image12.jpg?w=1200"
        ],
        price: "$",
        rating: 3.5, // Added rating
        description: "Crispy and juicy Japanese gyozas, perfect for a quick bite. The Gyoza Spot specializes in these delightful dumplings, offering various fillings and cooking styles. It's a casual and affordable place to satisfy your gyoza cravings.",
        tags: ["Japanese", "Gyoza", "Snacks"],
        contact: "+65 6767 8888",
        address: "112 East Coast Road"
    },
    {
        id: 23,
        name: "Vegan Delights",
        images: ["https://qul.imgix.net/361b6699-8714-455e-a4d7-867aa9080fec/695384_sld.jpg",
            "https://images.otstatic.com/prod1/42275719/2/large.jpg"
        ],
        price: "$$",
        rating: 4.2, // Added rating
        description: "Creative and delicious plant-based dishes for all palates. Vegan Delights proves that plant-based eating can be incredibly flavorful and exciting. Their innovative menu features everything from hearty mains to delectable desserts, all crafted without animal products. A must-visit for vegans and curious foodies alike.",
        tags: ["Vegan", "Plant-based", "Healthy"],
        contact: "+65 6545 6789",
        address: "50 Tras Street"
    },
    {
        id: 24,
        name: "The Dessert Parlour",
        images: [
            "https://media.timeout.com/images/106147091/750/562/image.jpg",
            "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/18/2c/32/ee/img-20190702-131952-largejpg.jpg"
        ],
        price: "$$",
        rating: 4.4, // Added rating
        description: "Indulge your sweet tooth at The Dessert Parlour, a haven for cakes, pastries, and artisanal ice cream. From classic cheesecakes to intricate tarts and unique ice cream flavors, every creation is a work of art. It's the perfect spot for an afternoon treat or a delightful end to your meal.",
        tags: ["Dessert", "Sweets", "Cafe"],
        contact: "+65 6123 9876",
        address: "20 Bugis Street"
    },
    {
        id: 25,
        name: "Thai Spice Kitchen",
        images: ["https://sethlui.com/wp-content/uploads/2022/09/thai-select-14-sawadee-thai.jpg"],
        price: "$$",
        rating: 4.1, // Added rating
        description: "Authentic Thai dishes with a perfect balance of sweet, sour, and spicy. Thai Spice Kitchen brings the vibrant flavors of Thailand to your table. Enjoy classic curries, flavorful stir-fries, and refreshing salads, all prepared with fresh herbs and spices. A great choice for a casual yet authentic Thai meal.",
        tags: ["Thai", "Spicy", "Asian"],
        contact: "+65 6789 5432",
        address: "42 Boat Quay"
    },
    {
        id: 26,
        name: "The Seafood Shack",
        images: ["https://dynamic-media-cdn.tripadvisor.com/media/photo-o/13/d5/7e/2a/bom.jpg",
            "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/13/d5/7e/2a/bom.jpg"
        ],
        price: "$$$",
        rating: 4.0, // Added rating
        description: "Fresh catches of the day, prepared simply and deliciously. The Seafood Shack offers a rustic and charming dining experience focused on the natural flavors of the ocean. Choose your fresh seafood and have it grilled, steamed, or fried to perfection. It's a relaxed spot for seafood lovers.",
        tags: ["Seafood", "Casual Dining", "Fresh"],
        contact: "+65 6234 1234",
        address: "99 East Coast Parkway"
    },
    {
        id: 27,
        name: "Artisan Bakery",
        images: ["https://media-cdn.tripadvisor.com/media/photo-s/1e/ae/ca/52/caption.jpg"],
        price: "$",
        rating: 4.5, // Added rating
        description: "Freshly baked breads, pastries, and sandwiches. Artisan Bakery is a delightful spot for high-quality baked goods. From crusty sourdoughs to flaky croissants and delectable cakes, everything is made with passion and precision. Pair your treat with a gourmet coffee for the perfect start to your day or a delightful afternoon break.",
        tags: ["Bakery", "Cafe", "Breakfast"],
        contact: "+65 6555 0000",
        address: "70 Telok Ayer Street"
    },
    {
        id: 28,
        name: "The Kebab House",
        images: ["https://media.timeout.com/images/105984286/750/562/image.jpg"],
        price: "$$",
        rating: 3.8, // Added rating
        description: "Succulent kebabs and Middle Eastern delights. The Kebab House offers a flavorful journey to the Middle East with its tender grilled meats, fresh salads, and aromatic rice. Enjoy classic shish kebabs, falafel, and hummus in a vibrant and welcoming atmosphere.",
        tags: ["Middle Eastern", "Kebab", "Grill"],
        contact: "+65 6876 1122",
        address: "15 Arab Street"
    },
    {
        id: 29,
        name: "Bubble Tea Bliss",
        images: ["https://middleclass.sg/wp-content/uploads/2021/11/Cing-Tea-Singapore-Shop-Exterior.jpg",
            "https://eatbook.sg/wp-content/uploads/2021/10/milk-tea.jpg",
            "https://eatbook.sg/wp-content/uploads/2021/10/cing-tea-flatlay.jpg",
            "https://middleclass.sg/wp-content/uploads/2021/11/Mashed-Taro-Milk-and-Honey-Lemon-Turquoise-Tea.jpg"
        ],
        price: "$",
        rating: 4.1, // Added rating
        description: "A wide variety of refreshing bubble teas and toppings. Bubble Tea Bliss is your go-to spot for customizable bubble tea creations. Choose from a vast selection of tea bases, milk options, fruit flavors, and an exciting array of toppings like pearls, jellies, and popping boba. Perfect for a sweet and refreshing pick-me-up.",
        tags: ["Drinks", "Bubble Tea", "Snacks"],
        contact: "+65 6000 9999",
        address: "200 Victoria Street"
    },
    {
        id: 30,
        name: "The Bistro Corner",
        images: [
            "https://images.squarespace-cdn.com/content/v1/6144be6638af333c227a3390/eaa74fee-8849-4d90-abf2-a8af87f60765/vineyard-at-hortpark-indoor-dining-area-and-wine-bar.jpg",
            "https://images.squarespace-cdn.com/content/v1/6144be6638af333c227a3390/9099e82c-943b-4ff6-9513-0c7da23e4de0/DSC_1126.jpg",
            "https://images.squarespace-cdn.com/content/v1/6144be6638af333c227a3390/0b509a60-e9a8-4172-a5fa-64779965ea66/vineyard-at-hortpark-french-menu-confit-duck-leg.jpg",
            "https://images.squarespace-cdn.com/content/v1/6144be6638af333c227a3390/80faae4a-99cb-4d52-8863-94f1511c0fcb/242427335_3671452009624083_7903107611704539873_n.jpg"
        ],
        price: "$$",
        rating: 4.3, // Added rating
        description: "Modern European bistro with a curated menu and relaxed atmosphere. The Bistro Corner offers a delightful culinary experience with its carefully crafted European dishes, focusing on fresh, seasonal ingredients. Enjoy a sophisticated yet comfortable meal, perfect for a casual dinner or a business lunch.",
        tags: ["European", "Bistro", "Casual Dining"],
        contact: "+65 6123 0000",
        address: "10 Cross Street"
    }
];