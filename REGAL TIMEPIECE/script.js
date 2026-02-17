document.addEventListener('DOMContentLoaded', () => {
    // --- Data para sa mga Produkto ---
    // ID ay ginagamit para sa URL at pagkuha ng detalye. Dapat unique.
    // Image filename ay dapat tugma sa nasa images/ folder.
    const productsData = [
        {
            id: 'rolex-1908',
            name: 'Rolex Perpetual 1908',
            collection: 'Perpetual',
            price: 'PHP 1,350,000',
            image: 'rolex_perpetual_1908.jpg',
            description: 'The Perpetual 1908 is a tribute to Rolex’s heritage, blending traditional watchmaking with modern elegance. Its slim profile and refined dial make it a distinguished choice.',
            features: [
                '40mm yellow gold case',
                'White dial with Arabic numerals and index hour markers',
                'Small seconds sub-dial at 6 o’clock',
                'Leather strap',
                'Calibre 7140 self-winding mechanical movement',
                'Water-resistant to 50 meters'
            ],
            isFeatured: true
        },
        {
            id: 'rolex-submariner',
            name: 'Rolex Submariner Date (Oystersteel)',
            collection: 'Oyster Perpetual Professional',
            price: 'PHP 850,000',
            image: 'rolex_submariner.jpg',
            description: 'The Oyster Perpetual Submariner Date in Oystersteel with a Cerachrom bezel insert in black and a black dial with large luminescent hour markers. Designed for divers.',
            features: [
                '41mm Oystersteel case',
                'Unidirectional rotatable bezel with black Cerachrom insert',
                'Black dial with Chromalight display',
                'Oyster bracelet',
                'Calibre 3235 self-winding mechanical movement',
                'Water-resistant to 300 meters'
            ],
            isFeatured: true
        },
        {
            id: 'rolex-daytona',
            name: 'Rolex Cosmograph Daytona (Oystersteel)',
            collection: 'Oyster Perpetual Professional',
            price: 'PHP 1,200,000',
            image: 'rolex_daytona.jpg',
            description: 'The Oyster Perpetual Cosmograph Daytona in Oystersteel, with a black dial and an Oyster bracelet. This iconic chronograph is built for endurance and precision.',
            features: [
                '40mm Oystersteel case',
                'Fixed bezel with engraved tachymetric scale',
                'Black dial with snailed counters',
                'Oyster bracelet',
                'Calibre 4131 self-winding mechanical chronograph movement',
                'Water-resistant to 100 meters'
            ],
            isFeatured: false // Not featured on home page
        },
        {
            id: 'rolex-datejust-36',
            name: 'Rolex Datejust 36 (Oystersteel & White Gold)',
            collection: 'Oyster Perpetual Classic',
            price: 'PHP 720,000',
            image: 'rolex_datejust.jpg',
            description: 'The Oyster Perpetual Datejust 36 in Oystersteel and white gold, with a fluted bezel, a bright blue dial and a Jubilee bracelet. A classic and timeless design.',
            features: [
                '36mm Oystersteel case',
                'Fluted white gold bezel',
                'Bright blue dial with Roman numerals',
                'Jubilee bracelet',
                'Calibre 3235 self-winding mechanical movement',
                'Water-resistant to 100 meters'
            ],
            isFeatured: true
        },
        {
            id: 'rolex-gmt-master-ii',
            name: 'Rolex GMT-Master II (Oystersteel)',
            collection: 'Oyster Perpetual Professional',
            price: 'PHP 980,000',
            image: 'rolex_gmt_master_ii.jpg',
            description: 'The Oyster Perpetual GMT-Master II in Oystersteel with a two-colour Cerachrom bezel insert in black and grey ceramic. Designed for global travellers.',
            features: [
                '40mm Oystersteel case',
                'Bidirectional rotatable 24-hour graduated bezel',
                'Black dial with large luminescent hour markers',
                'Oyster bracelet',
                'Calibre 3285 self-winding mechanical movement',
                'Water-resistant to 100 meters'
            ],
            isFeatured: true
        },
        {
            id: 'rolex-explorer',
            name: 'Rolex Explorer (Oystersteel)',
            collection: 'Oyster Perpetual Professional',
            price: 'PHP 650,000',
            image: 'rolex_explorer.jpg',
            description: 'The Oyster Perpetual Explorer in Oystersteel, with a distinctive black dial and highly legible Chromalight display. Built for explorers and adventurers.',
            features: [
                '36mm Oystersteel case',
                'Smooth bezel',
                'Black dial with 3, 6, 9 numerals',
                'Oyster bracelet',
                'Calibre 3230 self-winding mechanical movement',
                'Water-resistant to 100 meters'
            ],
            isFeatured: false
        },
        {
            id: 'rolex-sea-dweller',
            name: 'Roleex Sea-Dweller (Oystersteel)', // Fix typo
            collection: 'Oyster Perpetual Professional',
            price: 'PHP 950,000',
            image: 'rolex_sea_dweller.jpg',
            description: 'The Oyster Perpetual Sea-Dweller in Oystersteel, featuring a black dial and a robust Oyster bracelet. A professional divers\' watch, waterproof to 1,220 metres.',
            features: [
                '43mm Oystersteel case',
                'Unidirectional rotatable bezel with black Cerachrom insert',
                'Black dial with large luminescent hour markers',
                'Oyster bracelet with Rolex Glidelock extension system',
                'Calibre 3235 self-winding mechanical movement',
                'Water-resistant to 1,220 meters'
            ],
            isFeatured: false
        },
        {
            id: 'rolex-yacht-master-40',
            name: 'Rolex Yacht-Master 40 (Oystersteel & Platinum)',
            collection: 'Oyster Perpetual Professional',
            price: 'PHP 1,100,000',
            image: 'rolex_yacht_master.jpg',
            description: 'The Oyster Perpetual Yacht-Master 40 in Oystersteel and platinum, with a bidirectional rotatable platinum bezel and a dark rhodium dial. The watch of the open seas.',
            features: [
                '40mm Oystersteel case',
                'Bidirectional rotatable bezel with raised numerals in platinum',
                'Dark rhodium dial with blue second hand',
                'Oyster bracelet',
                'Calibre 3235 self-winding mechanical movement',
                'Water-resistant to 100 meters'
            ],
            isFeatured: true
        },
        {
            id: 'rolex-air-king',
            name: 'Rolex Air-King (Oystersteel)',
            collection: 'Oyster Perpetual Professional',
            price: 'PHP 680,000',
            image: 'rolex_air_king.jpg',
            description: 'The Oyster Perpetual Air-King in Oystersteel. It perpetuates the aeronautical heritage of the original Rolex Oyster, featuring a distinctive black dial with large 3, 6 and 9 numerals.',
            features: [
                '40mm Oystersteel case',
                'Smooth bezel',
                'Black dial with large 3, 6, 9 numerals and prominent minute scale',
                'Oyster bracelet',
                'Calibre 3230 self-winding mechanical movement',
                'Water-resistant to 100 meters'
            ],
            isFeatured: false
        },
        {
            id: 'rolex-milgauss',
            name: 'Rolex Milgauss (Oystersteel)',
            collection: 'Oyster Perpetual Professional',
            price: 'PHP 750,000',
            image: 'rolex_milgauss.jpg',
            description: 'The Oyster Perpetual Milgauss in Oystersteel, with its distinctive Z-blue dial and green sapphire crystal. Designed for scientists and engineers, resistant to magnetic fields.',
            features: [
                '40mm Oystersteel case',
                'Smooth bezel',
                'Z-blue dial with orange lightning-bolt second hand',
                'Green sapphire crystal',
                'Oyster bracelet',
                'Calibre 3131 self-winding mechanical movement with magnetic shield',
                'Water-resistant to 100 meters'
            ],
            isFeatured: false
        },
        {
            id: 'rolex-sky-dweller',
            name: 'Rolex Sky-Dweller (Oystersteel)',
            collection: 'Oyster Perpetual Classic',
            price: 'PHP 1,500,000',
            image: 'rolex_sky_dweller.jpg',
            description: 'The Oyster Perpetual Sky-Dweller in Oystersteel with a bright black dial and an Oyster bracelet. A highly innovative annual calendar and dual time zone watch.',
            features: [
                '42mm Oystersteel case',
                'Fluted bezel, Ring Command bidirectional rotatable',
                'Bright black dial with off-centre 24-hour disc',
                'Oyster bracelet',
                'Calibre 9002 self-winding mechanical movement',
                'Water-resistant to 100 meters'
            ],
            isFeatured: true
        },
        {
            id: 'rolex-day-date-40',
            name: 'Rolex Day-Date 40 (Yellow Gold)',
            collection: 'Oyster Perpetual Classic',
            price: 'PHP 2,800,000',
            image: 'rolex_day_date_40.jpg',
            description: 'The Oyster Perpetual Day-Date 40 in 18 ct yellow gold, with a champagne-colour dial and a President bracelet. The ultimate prestige watch, worn by presidents and visionaries.',
            features: [
                '40mm 18 ct yellow gold case',
                'Fluted bezel',
                'Champagne-colour dial with diamond-set hour markers',
                'President bracelet',
                'Calibre 3255 self-winding mechanical movement',
                'Water-resistant to 100 meters'
            ],
            isFeatured: true
        },
        {
            id: 'rolex-pearlmaster-39',
            name: 'Rolex Pearlmaster 39 (Everose Gold)',
            collection: 'Oyster Perpetual Classic',
            price: 'PHP 3,500,000',
            image: 'rolex_pearlmaster.jpg',
            description: 'The Oyster Perpetual Pearlmaster 39 in 18 ct Everose gold, with a diamond-set bezel and a white mother-of-pearl dial. A masterpiece of gem-setting.',
            features: [
                '39mm 18 ct Everose gold case',
                'Bezel set with diamonds',
                'White mother-of-pearl dial with diamond hour markers',
                'Pearlmaster bracelet',
                'Calibre 3235 self-winding mechanical movement',
                'Water-resistant to 100 meters'
            ],
            isFeatured: false
        },
        {
            id: 'rolex-cellini-date',
            name: 'Rolex Cellini Date (Everose Gold)',
            collection: 'Cellini',
            price: 'PHP 1,150,000',
            image: 'rolex_cellini_date.jpg',
            description: 'The Cellini Date in 18 ct Everose gold. A classic watch that reinvents the codes of timeless elegance with a contemporary touch. Features a date display on a sub-dial.',
            features: [
                '39mm 18 ct Everose gold case',
                'Domed and fluted bezel',
                'White dial with blue date disc',
                'Alligator leather strap',
                'Self-winding mechanical movement',
                'Water-resistant to 50 meters'
            ],
            isFeatured: false
        },
        {
            id: 'rolex-lady-datejust-28',
            name: 'Rolex Lady-Datejust 28 (Oystersteel & Everose Gold)',
            collection: 'Oyster Perpetual Classic',
            price: 'PHP 690,000',
            image: 'rolex_lady_datejust.jpg',
            description: 'The Oyster Perpetual Lady-Datejust 28 in Oystersteel and Everose gold, with a fluted bezel and a chocolate dial. A blend of robustness and elegance.',
            features: [
                '28mm Oystersteel case',
                'Everose gold fluted bezel',
                'Chocolate dial with diamond-set hour markers',
                'Jubilee bracelet',
                'Calibre 2236 self-winding mechanical movement',
                'Water-resistant to 100 meters'
            ],
            isFeatured: true
        },
        {
            id: 'rolex-op-36-green',
            name: 'Rolex Oyster Perpetual 36 (Green Dial)',
            collection: 'Oyster Perpetual Classic',
            price: 'PHP 450,000',
            image: 'rolex_op_36_green.jpg',
            description: 'The Oyster Perpetual 36 in Oystersteel with a vibrant green dial. A pure expression of the Oyster Perpetual concept, offering timeless form and function.',
            features: [
                '36mm Oystersteel case',
                'Smooth bezel',
                'Vibrant green dial with index hour markers',
                'Oyster bracelet',
                'Calibre 3230 self-winding mechanical movement',
                'Water-resistant to 100 meters'
            ],
            isFeatured: false
        },
        {
            id: 'rolex-op-41-silver',
            name: 'Rolex Oyster Perpetual 41 (Silver Dial)',
            collection: 'Oyster Perpetual Classic',
            price: 'PHP 500,000',
            image: 'rolex_op_41_silver.jpg',
            description: 'The Oyster Perpetual 41 in Oystersteel with a sophisticated silver dial. A universal and classic watch, symbolizing understated elegance and precision.',
            features: [
                '41mm Oystersteel case',
                'Smooth bezel',
                'Silver dial with sunray finish',
                'Oyster bracelet',
                'Calibre 3230 self-winding mechanical movement',
                'Water-resistant to 100 meters'
            ],
            isFeatured: false
        },
        {
            id: 'rolex-datejust-41-rhodium',
            name: 'Rolex Datejust 41 (Oystersteel, Rhodium Dial)',
            collection: 'Oyster Perpetual Classic',
            price: 'PHP 800,000',
            image: 'rolex_datejust_41_rhodium.jpg',
            description: 'The Oyster Perpetual Datejust 41 in Oystersteel with a smooth bezel, dark rhodium dial, and an Oyster bracelet. A modern take on a timeless classic.',
            features: [
                '41mm Oystersteel case',
                'Smooth bezel',
                'Dark rhodium dial with index hour markers',
                'Oyster bracelet',
                'Calibre 3235 self-winding mechanical movement',
                'Water-resistant to 100 meters'
            ],
            isFeatured: false
        },
        {
            id: 'rolex-gmt-master-ii-pepsi',
            name: 'Rolex GMT-Master II (Pepsi Bezel)',
            collection: 'Oyster Perpetual Professional',
            price: 'PHP 1,300,000',
            image: 'rolex_gmt_master_ii_pepsi.jpg',
            description: 'The Oyster Perpetual GMT-Master II in Oystersteel with the iconic two-colour Cerachrom bezel insert in red and blue ceramic, known as the "Pepsi" bezel.',
            features: [
                '40mm Oystersteel case',
                'Bidirectional rotatable 24-hour graduated bezel with red and blue Cerachrom insert',
                'Black dial with large luminescent hour markers',
                'Jubilee bracelet',
                'Calibre 3285 self-winding mechanical movement',
                'Water-resistant to 100 meters'
            ],
            isFeatured: true
        },
        {
            id: 'rolex-daytona-gold-green',
            name: 'Rolex Cosmograph Daytona (Yellow Gold, Green Dial)',
            collection: 'Oyster Perpetual Professional',
            price: 'PHP 3,000,000',
            image: 'rolex_daytona_gold_green.jpg',
            description: