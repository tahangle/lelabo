# Le Labo Product Barcode Directory

A simple web application to display Le Labo products and their barcodes for in-store scanning.

## Features

- **Classic Collection**: 19 fine fragrances
- **Home Creations**: 13 home fragrance products
- **Sets**: Discovery sets and travel collections with nested product selection
  - Travel Tube Refill (all 19 classic fragrances in 10ml)
  - DS 5 Classic Collection (5 signature scents)
  - DS 5 City Exclusives (5 city-exclusive fragrances)
- Click any product to view its barcode
- Nested navigation for sets - click a set to see all products inside
- Clean, minimalist design matching Le Labo aesthetic

## How to Use

1. Open `index.html` in your web browser
2. Click on any individual product to view its barcode
3. Click on a set (darker cards) to see all products within that set
4. Click on a product within a set to view its specific barcode
5. The barcode modal will display the product name and barcode image

## Adding Barcodes

To add barcodes for each product, edit the `products.js` file:

```javascript
{
    name: "Santal 33",
    barcode: "path/to/barcode-image.png",  // Path to barcode image file
    barcodeNumber: "1234567890123"          // Barcode number to display
}
```

### Steps to Add a Barcode:

1. Save your barcode images in a folder (e.g., `barcodes/`)
2. Update the product entry in `products.js`:
   - Set `barcode` to the image path
   - Set `barcodeNumber` to the actual barcode number

Example for individual products:
```javascript
{
    name: "Santal 33",
    barcode: "barcodes/santal-33.png",
    barcodeNumber: "3700435406533"
}
```

Example for products within sets:
```javascript
{
    name: "Travel Tube Refill",
    isSet: true,
    products: [
        {
            name: "Santal 33 - 10ml",
            barcode: "barcodes/santal-33-10ml.png",
            barcodeNumber: "3700435406540"
        },
        // ... more products
    ]
}
```

## File Structure

```
LeLabo/
├── index.html          # Main HTML page
├── styles.css          # Styling
├── products.js         # Product data and barcodes
├── app.js              # JavaScript functionality
└── README.md           # This file
```

## Product List

### Classic Collection (19 products)
Eucalyptus 20, Lavande 31, Thé Matcha 26, Santal 33, Another 13, Thé Noir 29, Rose 31, Bergamote 22, Baie 19, Lys 41, Tonka 25, Neroli 36, Ylang 49, Fleur d'Oranger 27, Patchouli 24, Labdanum 18, Jasmin 17, Vetiver 46, Ambrette 9

### Home Creations (13 products)
Cyprès 21, Ambroxyde 17, Santal 26, Encens 9, Palo Santo 14, Laurier 62, Calone 17, Petit Grain 21, Figue 15, Cade 26, Pin 12, Verveine 32, Cèdre 11

### Sets (3 sets)

**Travel Tube Refill** - All 19 classic fragrances in 10ml travel size

**DS 5 Classic Collection** - Discovery set with 5 signature fragrances:
- Another 13
- Santal 33
- Rose 31
- Bergamote 22
- Thé Matcha 26

**DS 5 City Exclusives** - Discovery set with 5 city-exclusive fragrances:
- Vanille 44 (Paris)
- Tubéreuse 40 (New York)
- Gaiac 10 (Tokyo)
- Poivre 23 (London)
- Musc 25 (Los Angeles)
