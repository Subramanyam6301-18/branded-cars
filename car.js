// Updated carData with 'electric' property
const carData = [
    { brand: 'audi', name: 'Audi RS e-tron GT', price: '₹1.79 Cr*', img: 'https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&q=80&w=800', electric: true },
    { brand: 'porsche', name: 'Porsche 911 GT3', price: '₹2.75 Cr*', img: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800', electric: false },
    { brand: 'ferrari', name: 'Ferrari SF90', price: '₹7.50 Cr*', img: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&q=80&w=800', electric: false },
    { brand: 'benz', name: 'Mercedes-AMG G63', price: '₹3.30 Cr*', img: 'https://images.unsplash.com/photo-1520031441872-265e4ff70366?auto=format&fit=crop&q=80&w=800', electric: false },
    { brand: 'audi', name: 'Audi Q8 e-tron', price: '₹1.15 Cr*', img: 'https://images.unsplash.com/photo-1606152421802-db97b9c7a11b?auto=format&fit=crop&q=80&w=800', electric: true },
    { brand: 'Mahindra Thar', name: 'Thar 4x4', price: '₹15.50 Lakh*', img: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/204996/thar-2025-exterior-right-front-three-quarter-5.png?isig=0&q=80', electric: false },
    { brand: 'Ducati', name: 'Panigale V4', price: '₹27.41 Lakh*', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUJPXnVosyWYeZSk7MOyWPBqnt21XjSkqX4A&s', electric: false },
    { brand: 'Wrangler Rubicon', name: 'Wrangler Rubicon', price: '₹67.65 Lakh*', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1m8g4HX1JhpFeMtAmNrboHtPjXW3kr-lJAJnS8C7CA2BxOHS9U-TeyI4&s', electric: false },
    { brand: 'Ola', name: 'S1 Pro', price: '₹1.40 Lakh*', img: 'https://images.unsplash.com/photo-1620311210423-870371903960?w=800', electric: true }
];

const mainGrid = document.getElementById('car-grid');

function switchTab(view) {
    let html = "";
    
    switch(view) {
        case 'models':
            html = carData.map(car => renderCarCard(car)).join('');
            break;
            
        case 'electric':
            const evs = carData.filter(car => car.electric);
            html = evs.length ? evs.map(car => renderCarCard(car)).join('') : "<p class='col-span-full'>No Electric Vehicles Found.</p>";
            break;

        case 'customer':
            html = `
                <div class="col-span-full py-20 bg-white text-black rounded-3xl animate-fade-in text-center">
                    <h2 class="text-5xl font-black mb-4 uppercase">We are with you 24x7</h2>
                    <p class="text-2xl font-bold text-red-600">Call Support: 7780259695</p>
                    <button class="mt-8 px-10 py-4 bg-black text-white rounded-full font-bold">Contact Helpdesk</button>
                </div>`;
            break;

        case 'ceo':
            html = `
                <div class="col-span-full flex flex-col md:flex-row bg-zinc-900 rounded-3xl overflow-hidden border border-red-600/30">
                    <img src="https://media.licdn.com/dms/image/v2/D5603AQE0l1tDK2_8FQ/profile-displayphoto-scale_200_200/B56ZsdrKCaHIAY-/0/1765729412601?e=1773878400&v=beta&t=Bx1uNJOHKaB4ERHqYHWsHLI0JNTgJWNFRnu-2qPN5v4" class="w-full md:w-1/3 object-cover">
                    <div class="p-12 text-left">
                        <h2 class="text-5xl font-black text-red-600 mb-2">SUBRAMANYAM</h2>
                        <p class="text-xl mb-6 text-gray-400">Founder & CEO</p>
                        <div class="grid grid-cols-2 gap-6 text-lg">
                            <p><span class="text-gray-500 uppercase text-xs block">Age</span> 20 Years</p>
                            <p><span class="text-gray-500 uppercase text-xs block">Education</span> Masters, B.Tech</p>
                            <p class="col-span-2"><span class="text-gray-500 uppercase text-xs block">PA Number</span> 9959994959</p>
                        </div>
                    </div>
                </div>`;
            break;

        case 'warranty':
            html = `<div class="col-span-full p-12 bg-zinc-900 rounded-3xl text-left border-l-4 border-red-600">
                <h2 class="text-4xl font-black mb-6">EXTENDED WARRANTY</h2>
                <p class="mb-4 text-xl">Vehicle Number: <span class="text-red-600 font-bold">AP39-SU-0001</span></p>
                <ul class="space-y-4 text-gray-300">
                    <li>• Comprehensive coverage for Engine Top parts and Inner parts.</li>
                    <li>• Special parts coverage included in our Premium Package.</li>
                    <li>• Zero-depreciation insurance tie-up with special package pricing.</li>
                </ul>
            </div>`;
            break;

        case 'colors':
            html = `<div class="col-span-full p-12 bg-white text-black rounded-3xl text-center">
                <h2 class="text-4xl font-black mb-6 uppercase">Color Customization</h2>
                <p class="text-xl mb-8">Unleash your creativity. Customer can create their own design and color for their new vehicle in our Studio.</p>
                <div class="flex justify-center gap-4">
                    <div class="w-12 h-12 rounded-full bg-red-600"></div>
                    <div class="w-12 h-12 rounded-full bg-black"></div>
                    <div class="w-12 h-12 rounded-full bg-gray-400"></div>
                    <div class="w-12 h-12 rounded-full bg-blue-900"></div>
                </div>
            </div>`;
            break;

        case 'insurance':
            html = `<div class="col-span-full p-12 bg-zinc-900 rounded-3xl text-left">
                <h2 class="text-3xl font-black mb-8 border-b border-white/10 pb-4">INSURANCE PORTAL</h2>
                <div class="grid md:grid-cols-2 gap-10">
                    <div>
                        <p class="text-gray-400 uppercase text-xs">Policy Period</p>
                        <p class="text-xl">Start: 01-Jan-2024 | End: 31-Dec-2029</p>
                    </div>
                    <div>
                        <p class="text-gray-400 uppercase text-xs">Payment Section</p>
                        <p class="text-green-500 text-xl font-bold uppercase">Transaction History: Paid</p>
                    </div>
                </div>
            </div>`;
            break;

        case 'book-audi':
            html = `<div class="col-span-full p-12 bg-white text-black rounded-3xl">
                <h2 class="text-4xl font-black mb-4 uppercase">Book My Vehicle</h2>
                <p class="mb-8">User can book their luxury cars and bikes through our online VIP portal.</p>
                <button class="bg-black text-white px-10 py-4 font-bold rounded">START BOOKING</button>
            </div>`;
            break;

        case 'online-services':
            html = `<div class="col-span-full p-12 bg-zinc-900 rounded-3xl text-left border-t-4 border-red-600">
                <h2 class="text-3xl font-black mb-6 uppercase">Mobile Repair Service</h2>
                <p class="mb-6">Our expert workers details: ID-7780, Specialist in Luxury Engines.</p>
                <p class="text-gray-400">Technicians will repair the car directly from the booking area. Payment section integrated.</p>
            </div>`;
            break;

        case 'test-drive':
            html = `<div class="col-span-full p-12 bg-white text-black rounded-3xl">
                <h2 class="text-3xl font-black mb-4">BOOK A TEST DRIVE</h2>
                <p class="mb-6">Select your ride date and time. Provide your details and specific area to ride.</p>
                <input type="datetime-local" class="border p-3 mb-4 rounded w-full max-w-md">
            </div>`;
            break;

        case 'delivery':
            html = `<div class="col-span-full p-12 bg-zinc-900 rounded-3xl text-left">
                <h2 class="text-3xl font-black mb-6">ALL OVER INDIA DELIVERY</h2>
                <p class="text-xl mb-4 text-red-600 font-bold">Tracking Active</p>
                <p>Track your vehicle and check delivery date from our nationwide logistic network.</p>
            </div>`;
            break;

        case 'performance':
            html = `<div class="col-span-full p-12 bg-white text-black rounded-3xl">
                <h2 class="text-3xl font-black mb-6">PERFORMANCE MODE</h2>
                <div class="space-y-4 text-left">
                    <p>• Top Speed Efficiency: All branded vehicles rated at 98%</p>
                    <p>• Road Stability: Superior aero-performance on luxury models.</p>
                    <p>• Customer Ratings: ★★★★★ (4.9/5)</p>
                </div>
            </div>`;
            break;
    }
    mainGrid.innerHTML = html;
}

function renderCarCard(car) {
    return `
        <div class="info-card rounded-xl overflow-hidden text-left bg-zinc-900 shadow-xl animate-fade-in">
            <img src="${car.img}" class="w-full h-64 object-cover">
            <div class="p-8">
                <p class="text-red-600 text-xs font-bold uppercase tracking-widest">${car.brand}</p>
                <h3 class="text-2xl font-black my-2">${car.name}</h3>
                <div class="flex justify-between items-center mt-6">
                    <span class="text-xl font-light">${car.price}</span>
                    <button class="px-6 py-2 border border-white/20 hover:bg-white hover:text-black transition text-xs font-bold uppercase">Details</button>
                </div>
            </div>
        </div>
    `;
}

// Ensure first load shows all models
window.onload = () => switchTab('models');

// Separate Brand Filtering
function filterCars(brand) {
    if(brand === 'all') {
        switchTab('models');
    } else {
        const filtered = carData.filter(car => car.brand.toLowerCase().includes(brand.toLowerCase()));
        mainGrid.innerHTML = filtered.map(car => renderCarCard(car)).join('');
    }
}