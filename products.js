// Product database with barcode information
const products = {
    classicCollection: [
        { name: "Eucalyptus 20 - 1.5ml", barcode: "barcodes/1.5ml/eucalyptus-20.png", barcodeNumber: "J3EH010000", aliases: ["e20", "eucalyptus20"] },
        { name: "Lavande 31 - 1.5ml", barcode: "barcodes/1.5ml/lavande-31.png", barcodeNumber: "J3LG010000", aliases: ["l31", "lavande31"] },
        { name: "Thé Matcha 26 - 1.5ml", barcode: "barcodes/1.5ml/the-matcha-26.png", barcodeNumber: "J43W010000", aliases: ["tm26", "thematcha26", "matcha26"] },
        { name: "Santal 33 - 1.5ml", barcode: "barcodes/1.5ml/santal-33.png", barcodeNumber: "J1EL010000", aliases: ["s33", "santal33"] },
        { name: "Another 13 - 1.5ml", barcode: "barcodes/1.5ml/another-13.png", barcodeNumber: "J429010000", aliases: ["a13", "another13"] },
        { name: "Thé Noir 29 - 1.5ml", barcode: "barcodes/1.5ml/the-noir-29.png", barcodeNumber: "J43K010000", aliases: ["tn29", "thenoir29", "noir29"] },
        { name: "Rose 31 - 1.5ml", barcode: "barcodes/1.5ml/rose-31.png", barcodeNumber: "J448010000", aliases: ["r31", "rose31"] },
        { name: "Bergamote 22 - 1.5ml", barcode: "barcodes/1.5ml/bergamote-22.png", barcodeNumber: "J42C010000", aliases: ["b22", "bergamote22"] },
        { name: "Baie 19 - 1.5ml", barcode: "barcodes/1.5ml/baie-19.png", barcodeNumber: "J42K010000", aliases: ["b19", "baie19"] },
        { name: "Lys 41 - 1.5ml", barcode: "barcodes/1.5ml/lys-41.png", barcodeNumber: "J44Z010000", aliases: ["l41", "lys41"] },
        { name: "Tonka 25 - 1.5ml", barcode: "barcodes/1.5ml/tonka-25.png", barcodeNumber: "J43N010000", aliases: ["t25", "tonka25"] },
        { name: "Neroli 36 - 1.5ml", barcode: "barcodes/1.5ml/neroli-36.png", barcodeNumber: "J444010000", aliases: ["n36", "neroli36"] },
        { name: "Ylang 49 - 1.5ml", barcode: "barcodes/1.5ml/ylang-49.png", barcodeNumber: "J43X010000", aliases: ["y49", "ylang49"] },
        { name: "Fleur d'Oranger 27 - 1.5ml", barcode: "barcodes/1.5ml/fleur-oranger-27.png", barcodeNumber: "J42L010000", aliases: ["fdo27", "fo27", "fleuroranger27", "fleur27"] },
        { name: "Patchouli 24 - 1.5ml", barcode: "barcodes/1.5ml/patchouli-24.png", barcodeNumber: "J1EJ010000", aliases: ["p24", "patchouli24"] },
        { name: "Labdanum 18 - 1.5ml", barcode: "barcodes/1.5ml/labdanum-18.png", barcodeNumber: "J42H010000", aliases: ["l18", "labdanum18"] },
        { name: "Jasmin 17 - 1.5ml", barcode: "barcodes/1.5ml/jasmin-17.png", barcodeNumber: "J42J010000", aliases: ["j17", "jasmin17"] },
        { name: "Vetiver 46 - 1.5ml", barcode: "barcodes/1.5ml/vetiver-46.png", barcodeNumber: "J43P010000", aliases: ["v46", "vetiver46"] },
        { name: "Ambrette 9 - 1.5ml", barcode: "barcodes/1.5ml/ambrette-9.png", barcodeNumber: "J42A010000", aliases: ["a9", "ambrette9"] }
    ],
    cityCollection: [
        { name: "Vanille 44 - 1.5ml", barcode: "barcodes/city-exclusives/vanille-44.png", barcodeNumber: "J466010000", disabled: false, aliases: ["v44", "vanille44"] },
        { name: "Osmanthus 19 - 1.5ml", barcode: "barcodes/city-exclusives/osmanthus-19.png", barcodeNumber: "J0DC010000", disabled: false, aliases: ["o19", "osmanthus19"] },
        { name: "Gaiac 10 - 1.5ml", barcode: "barcodes/city-exclusives/gaiac-10.png", barcodeNumber: "J472010000", disabled: false, aliases: ["g10", "gaiac10"] },
        { name: "Cedrat 37 - 1.5ml", barcode: "barcodes/city-exclusives/cedrat-37.png", barcodeNumber: "J37301R000", disabled: false, aliases: ["c37", "cedrat37"] },
        { name: "Tabac 28 - 1.5ml", barcode: "barcodes/city-exclusives/tabac-28.png", barcodeNumber: "J45R010000", disabled: false, aliases: ["t28", "tabac28"] },
        { name: "Coriandre 39 - 1.5ml", barcode: "barcodes/city-exclusives/coriandre-39.png", barcodeNumber: "J47Y010000", disabled: false, aliases: ["c39", "coriandre39"] },
        { name: "Myrrhe 55 - 1.5ml", barcode: "barcodes/city-exclusives/myrrhe-55.png", barcodeNumber: "J332010000", disabled: false, aliases: ["m55", "myrrhe55"] },
        { name: "Mousse de Chêne 30 - 1.5ml", barcode: "barcodes/city-exclusives/mousse-de-chene-30.png", barcodeNumber: "J459010000", disabled: false, aliases: ["mdc30", "mc30", "moussechene30", "mousse30"] },
        { name: "Citron 28 - 1.5ml", barcode: "barcodes/city-exclusives/citron-28.png", barcodeNumber: "J46L010000", disabled: false, aliases: ["c28", "citron28"] },
        { name: "Musc 25 - 1.5ml", barcode: "barcodes/city-exclusives/musc-25.png", barcodeNumber: "J45G010000", disabled: false, aliases: ["m25", "musc25"] },
        { name: "Bigarade 18 - 1.5ml", barcode: "barcodes/city-exclusives/bigarade-18.png", barcodeNumber: "J467010000", disabled: false, aliases: ["b18", "bigarade18"] },
        { name: "Tubéreuse 40 - 1.5ml", barcode: "barcodes/city-exclusives/tubereuse-40.png", barcodeNumber: "J457010000", disabled: false, aliases: ["t40", "tubereuse40"] },
        { name: "Poivre 23 - 1.5ml", barcode: "barcodes/city-exclusives/poivre-23.png", barcodeNumber: "J45H010000", disabled: false, aliases: ["p23", "poivre23"] },
        { name: "Cuir 28 - 1.5ml", barcode: "barcodes/city-exclusives/cuir-28.png", barcodeNumber: "J46X010000", disabled: false, aliases: ["c28", "cuir28"] },
        { name: "Baie Rose 26 - 1.5ml", barcode: "barcodes/city-exclusives/baie-rose-26.png", barcodeNumber: "J46H010000", disabled: false, aliases: ["br26", "baierose26"] },
        { name: "Limette 37 - 1.5ml", barcode: "barcodes/city-exclusives/limette-37.png", barcodeNumber: "J458010000", disabled: false, aliases: ["l37", "limette37"] },
        { name: "Aldehyde 44 - 1.5ml", barcode: "barcodes/city-exclusives/aldehyde-44.png", barcodeNumber: "J461010000", disabled: false, aliases: ["a44", "aldehyde44"] },
        { name: "Benjoin 19 - 1.5ml", barcode: "barcodes/city-exclusives/benjoin-19.png", barcodeNumber: "J46E010000", disabled: false, aliases: ["b19", "benjoin19"] }
    ],
    amenities: [
        { name: "Tote Bag Gold", barcode: "barcodes/amenities/tote-bag-gold.png", barcodeNumber: "J0J6010000" },
        { name: "Tote Bag Denim", barcode: "barcodes/amenities/tote-bag-denim.png", barcodeNumber: "J477010001" },
        { name: "Scented Notebook", barcode: "barcodes/amenities/scented-notebook.png", barcodeNumber: "J0J3010000" },
        { name: "Wabi Sabi Book", barcode: "barcodes/amenities/wabi-sabi-book.png", barcodeNumber: "J0J5010000" }
    ],
    home: [
        { name: "S26 Diffuser Oil", barcode: "barcodes/home/s26-diffuser-oil.png", barcodeNumber: "J0FN010000" },
        { name: "Glass Bulb Diffuser", barcode: "barcodes/home/glass-bulb-diffuser.png", barcodeNumber: "J383010000" }
    ],
    grooming: [
        { name: "Beard Oil", barcode: "barcodes/grooming/beard-oil.png", barcodeNumber: "J0HL010000" }
    ],
    sets: [
        {
            name: "Travel Tube Refill",
            isSet: true,
            products: [
                { name: "Lavande 31 - 10ml", barcode: "barcodes/10ml/lavande-31.png", barcodeNumber: "J423010000" },
                { name: "Thé Matcha 26 - 10ml", barcode: "barcodes/10ml/the-matcha-26.png", barcodeNumber: "J393010000" },
                { name: "Santal 33 - 10ml", barcode: "barcodes/10ml/santal-33.png", barcodeNumber: "J0A0010000" },
                { name: "Another 13 - 10ml", barcode: "barcodes/10ml/another-13.png", barcodeNumber: "J0HC010000" },
                { name: "Thé Noir 29 - 10ml", barcode: "barcodes/10ml/the-noir-29.png", barcodeNumber: "J0AF010000" },
                { name: "Rose 31 - 10ml", barcode: "barcodes/10ml/rose-31.png", barcodeNumber: "J09E010000" },
                { name: "Bergamote 22 - 10ml", barcode: "barcodes/10ml/bergamote-22.png", barcodeNumber: "J0HF010000" },
                { name: "Baie 19 - 10ml", barcode: "barcodes/10ml/baie-19.png", barcodeNumber: "J2KG010000" },
                { name: "Lys 41 - 10ml", barcode: "barcodes/10ml/lys-41.png", barcodeNumber: "J07C010000" },
                { name: "Tonka 25 - 10ml", barcode: "barcodes/10ml/tonka-25.png", barcodeNumber: "J1JW010000" },
                { name: "Neroli 36 - 10ml", barcode: "barcodes/10ml/neroli-36.png", barcodeNumber: "J07X010000" },
                { name: "Ylang 49 - 10ml", barcode: "barcodes/10ml/ylang-49.png", barcodeNumber: "J0CE010000" },
                { name: "Fleur d'Oranger 27 - 10ml", barcode: "barcodes/10ml/fleur-oranger-27.png", barcodeNumber: "J047010000" }
            ]
        },
        {
            name: "DS 5 Classic Collection",
            isSet: true,
            products: [
                { name: "Another 13", barcode: "barcodes/1.5ml/another-13.png", barcodeNumber: "J429010000" },
                { name: "Santal 33", barcode: "barcodes/1.5ml/santal-33.png", barcodeNumber: "J1EL010000" },
                { name: "Rose 31", barcode: "barcodes/1.5ml/rose-31.png", barcodeNumber: "J448010000" },
                { name: "Bergamote 22", barcode: "barcodes/1.5ml/bergamote-22.png", barcodeNumber: "J42C010000" },
                { name: "Thé Matcha 26", barcode: "barcodes/1.5ml/the-matcha-26.png", barcodeNumber: "J43W010000" }
            ]
        },
        {
            name: "DS 5 City Exclusives",
            isSet: true,
            disabled: false,
            products: [
                { name: "Osmanthus 19 - Kyoto", barcode: "barcodes/city-exclusives/osmanthus-19.png", barcodeNumber: "J0DC010000" },
                { name: "Gaiac 10 - Tokyo", barcode: "barcodes/city-exclusives/gaiac-10.png", barcodeNumber: "J472010000" },
                { name: "Vanille 44 - Paris", barcode: "barcodes/city-exclusives/vanille-44.png", barcodeNumber: "J466010000" },
                { name: "Cedrat 37 - Berlin", barcode: "barcodes/city-exclusives/cedrat-37.png", barcodeNumber: "J37301R000" },
                { name: "Tabac 28 - Miami", barcode: "barcodes/city-exclusives/tabac-28.png", barcodeNumber: "J45R010000" },
                { name: "Coriandre 39 - Mexico City", barcode: "barcodes/city-exclusives/coriandre-39.png", barcodeNumber: "J47Y010000" },
                { name: "Myrrhe 55 - Shanghai", barcode: "barcodes/city-exclusives/myrrhe-55.png", barcodeNumber: "J332010000" },
                { name: "Mousse de Chêne 30 - Amsterdam", barcode: "barcodes/city-exclusives/mousse-de-chene-30.png", barcodeNumber: "J459010000" },
                { name: "Citron 28 - Seoul", barcode: "barcodes/city-exclusives/citron-28.png", barcodeNumber: "J46L010000" },
                { name: "Musc 25 - Los Angeles", barcode: "barcodes/city-exclusives/musc-25.png", barcodeNumber: "J45G010000" },
                { name: "Bigarade 18 - Hong Kong", barcode: "barcodes/city-exclusives/bigarade-18.png", barcodeNumber: "J467010000" },
                { name: "Tubéreuse 40 - New York", barcode: "barcodes/city-exclusives/tubereuse-40.png", barcodeNumber: "J457010000" },
                { name: "Poivre 23 - London", barcode: "barcodes/city-exclusives/poivre-23.png", barcodeNumber: "J45H010000" },
                { name: "Cuir 28 - Dubai", barcode: "barcodes/city-exclusives/cuir-28.png", barcodeNumber: "J46X010000" },
                { name: "Baie Rose 26 - Chicago", barcode: "barcodes/city-exclusives/baie-rose-26.png", barcodeNumber: "J46H010000" },
                { name: "Limette 37 - San Francisco", barcode: "barcodes/city-exclusives/limette-37.png", barcodeNumber: "J458010000" },
                { name: "Aldehyde 44 - Dallas", barcode: "barcodes/city-exclusives/aldehyde-44.png", barcodeNumber: "J461010000" },
                { name: "Benjoin 19 - Moscow", barcode: "barcodes/city-exclusives/benjoin-19.png", barcodeNumber: "J46E010000" }
            ]
        }
    ]
};
