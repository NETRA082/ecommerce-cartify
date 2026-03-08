const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Sample products data
const products = [
    { id: 1, name: 'Sunscreen SPF 30', price: 499.99, image: 'https://th.bing.com/th/id/R.d347d2208ad6696196fd2fa1539bb101?rik=ktW2DtpvnWv7sg&riu=http%3a%2f%2fsandyflann.com%2fwp-content%2fuploads%2f2015%2f05%2fSunscreen.jpg&ehk=p6LW2Rm7WmIjhr%2bY2ZMRTk1A0bTjZz4DxyLss7O200M%3d&risl=&pid=ImgRaw&r=0' },
    { id: 2, name: 'Moisturizer Cream', price: 349.99, image: 'https://iwhitekorea.com.ph/wp-content/uploads/2021/09/PB_Aqua-copy-21-min-1024x1024.jpg' },
    { id: 3, name: 'Face Wash', price: 319.99, image: 'https://shopstation.ng/wp-content/uploads/2023/05/51lV2Pem64L._SL1000_.jpg' },
    { id: 4, name: 'Lip Balm', price: 99.99, image: 'https://m.media-amazon.com/images/I/61ER6HJuk5L._SL1500_.jpg' },
    { id: 5, name: 'Body Lotion', price: 224.99, image: 'https://i5.walmartimages.com/seo/NIVEA-Essentially-Enriched-Body-Lotion-for-Dry-Skin-20-Fl-Oz-Pump-Bottle_18b986ed-ba83-4920-9235-e0213a0fe44a.433cd9e983676e24b914e4f82796e38e.jpeg' },
    { id: 6, name: 'Hair Serum', price: 634.99, image: 'https://media6.ppl-media.com/tr:h-750,w-750,c-at_max,dpr-2/static/img/product/361035/streax-walnut-hair-serum-pack-of-3-3-pcs_1_display_1692872377_882bbfa8.jpg' },
    { id: 7, name: 'Eye Cream', price: 339.99, image: 'https://i5.walmartimages.com/seo/Eye-Care-Cream-Natural-Tightening-Eye-Cream-Green-Tea-Eye-Serum-Eye-Cream-Reduces-Eye-Bags-Wrinkles-Moisturizing-Eye-Cream-for-All-Skin-Types_77ac83f3-d61f-4a04-8790-2dfa2fca687d.01655e597a1e52d26e033bc7117cb902.jpeg' },
    { id: 8, name: 'Face Mask', price: 114.99, image: 'https://image.made-in-china.com/2f0j00KeTkJiIqQAcj/Private-Label-Facial-Mask-Whiten-Vitamin-C-Beauty-Skin-Care-Mask-Facial-Moisturizing-Fruit-Sheet-Face-Mask.jpg' },
    { id: 9, name: 'Shampoo', price: 499, image: 'https://tse4.mm.bing.net/th/id/OIP.JrmzIhIvTEh2yJBtjXON2wHaJG?rs=1&pid=ImgDetMain&o=7&rm=3' },
    { id: 10, name: 'Conditioner', price: 599, image: 'https://i5.walmartimages.com/asr/4cf0537f-4268-421c-b9a4-d554d512ced3_2.6183862b8dcfe5701ed8b39872dee099.jpeg' },
    { id: 11, name: 'Body Scrub', price: 799, image: 'https://m.media-amazon.com/images/I/71mPN1QlerL._AC_.jpg' },
    { id: 12, name: 'Perfume', price: 499, image: 'https://cdn.pixabay.com/photo/2017/10/03/12/07/bottle-2812214_1280.jpg' },
    { id: 13, name: 'Cleanser', price: 599, image: 'https://i5.walmartimages.com/seo/CeraVe-Foaming-Facial-Cleanser-Daily-Face-Wash-for-Normal-to-Oily-Skin-12-fl-oz_a74a3654-07aa-47c6-9377-117b3a532e6e.fc02eb8e8fc31ee17f086caa896a8d87.jpeg' }
];

let cart = [];

// GET products
app.get('/api/products', (req, res) => {
    res.json(products);
});

// POST cart (add item)
app.post('/api/cart', (req, res) => {
    const { productId, productName, price, quantity } = req.body;
    cart.push({ productId, productName, price, quantity });
    res.json({ message: 'Item added to cart', cart });
});

// GET cart
app.get('/api/cart', (req, res) => {
    res.json(cart);
});

// DELETE cart item
app.delete('/api/cart/:id', (req, res) => {
    cart = cart.filter(item => item.productId !== parseInt(req.params.id));
    res.json({ message: 'Item removed', cart });
});

app.listen(5000, () => console.log('Server running on http://localhost:5000'));