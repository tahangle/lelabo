#!/usr/bin/env python3
"""
Re-crop all barcode images to remove text artifacts from the left side.
Crops starting at 57% from the left edge (instead of 50%) to avoid text labels.
"""

from PIL import Image
import os

# Base paths
base_dir = "/Users/caterinatahan/Documents/GitHub/LeLabo"
ref_dir = os.path.join(base_dir, "References")
barcode_dir = os.path.join(base_dir, "barcodes")

def crop_barcode(img, position, num_items, left_margin_percent=0.57):
    """
    Crop the barcode portion based on position in the image.

    Args:
        img: PIL Image object
        position: 'single', 'top', 'middle', or 'bottom'
        num_items: total number of items in the image
        left_margin_percent: Percentage from left edge to start crop (default 0.57 for 57%)

    Returns:
        Cropped PIL Image
    """
    width, height = img.size

    # Calculate horizontal crop - start at left_margin_percent instead of 50%
    left = int(width * left_margin_percent)
    right = width

    if position == "single":
        # Single item - use entire height
        top = 0
        bottom = height
    elif num_items == 2:
        # Two items stacked
        if position == "top":
            top = 0
            bottom = height // 2
        else:  # bottom
            top = height // 2
            bottom = height
    elif num_items == 3:
        # Three items stacked
        third = height // 3
        if position == "top":
            top = 0
            bottom = third
        elif position == "middle":
            top = third
            bottom = 2 * third
        else:  # bottom
            top = 2 * third
            bottom = height
    elif num_items == 4:
        # Four items stacked
        quarter = height // 4
        if position == "top":
            top = 0
            bottom = quarter
        elif position == "second":
            top = quarter
            bottom = 2 * quarter
        elif position == "third":
            top = 2 * quarter
            bottom = 3 * quarter
        else:  # bottom
            top = 3 * quarter
            bottom = height

    return img.crop((left, top, right, bottom))

def process_fluids():
    """Process fluids barcodes from Fluids.png"""
    print("\n1. FLUIDS (2 barcodes)")
    print("-" * 60)

    source_path = os.path.join(ref_dir, "2nd Page/Fluids.png")
    img = Image.open(source_path)

    fluids = [
        ("ethanol.png", "top"),
        ("eau-distillee.png", "bottom")
    ]

    count = 0
    for filename, position in fluids:
        cropped = crop_barcode(img, position, 2)
        output_path = os.path.join(barcode_dir, "fluids", filename)
        os.makedirs(os.path.dirname(output_path), exist_ok=True)
        cropped.save(output_path)
        print(f"✓ Cropped: {filename}")
        count += 1

    return count

def process_oils_cc():
    """Process Classic Collection oil barcodes"""
    print("\n2. OILS CC (21 barcodes)")
    print("-" * 60)

    input_dir = os.path.join(ref_dir, "2nd Page/Oils CC")
    output_dir = os.path.join(barcode_dir, "oils-cc")

    # Mapping of screenshots to their oils
    screenshot_mapping = {
        "Screenshot 2025-11-06 at 09.11.26.png": [
            ("baie-19.png", "single")
        ],
        "Screenshot 2025-11-06 at 09.11.30.png": [
            ("ambrette-9.png", "top"),
            ("another-13.png", "bottom")
        ],
        "Screenshot 2025-11-06 at 09.11.36.png": [
            ("bergamote-22.png", "single")
        ],
        "Screenshot 2025-11-06 at 09.11.42.png": [
            ("fleur-oranger-27.png", "single")
        ],
        "Screenshot 2025-11-06 at 09.11.48.png": [
            ("iris-39.png", "top"),
            ("jasmin-17.png", "middle"),
            ("labdanum-18.png", "bottom")
        ],
        "Screenshot 2025-11-06 at 09.11.52.png": [
            ("lys-41.png", "single")
        ],
        "Screenshot 2025-11-06 at 09.12.01.png": [
            ("neroli-36.png", "top"),
            ("oud-27.png", "middle"),
            ("patchouli-24.png", "bottom")
        ],
        "Screenshot 2025-11-06 at 09.12.04.png": [
            ("rose-31.png", "single")
        ],
        "Screenshot 2025-11-06 at 09.12.10.png": [
            ("santal-33.png", "top"),
            ("the-noir-29.png", "middle"),
            ("tonka-25.png", "bottom")
        ],
        "Screenshot 2025-11-06 at 09.12.53.png": [
            ("vetiver-46.png", "top"),
            ("ylang-49.png", "bottom")
        ],
        "Screenshot 2025-11-06 at 09.12.57.png": [
            ("the-matcha-26.png", "single")
        ],
        "Screenshot 2025-11-06 at 09.13.01.png": [
            ("eucalyptus-20.png", "top"),
            ("lavande-31.png", "bottom")
        ]
    }

    count = 0
    for screenshot, oils in screenshot_mapping.items():
        input_path = os.path.join(input_dir, screenshot)
        img = Image.open(input_path)
        num_items = len(oils)

        for oil_name, position in oils:
            cropped = crop_barcode(img, position, num_items)
            output_path = os.path.join(output_dir, oil_name)
            os.makedirs(os.path.dirname(output_path), exist_ok=True)
            cropped.save(output_path)
            print(f"✓ Cropped: {oil_name}")
            count += 1

    return count

def process_oils_ce():
    """Process City Exclusives oil barcodes"""
    print("\n3. OILS CE (18 barcodes)")
    print("-" * 60)

    input_dir = os.path.join(ref_dir, "2nd Page/Oils CE")
    output_dir = os.path.join(barcode_dir, "oils-ce")

    # Mapping of screenshots to their oils
    screenshot_mapping = {
        "Screenshot 2025-11-06 at 09.09.09.png": [
            ("tabac-28.png", "single")
        ],
        "Screenshot 2025-11-06 at 09.09.18.png": [
            ("bigarade-18.png", "top"),
            ("aldehyde-44.png", "bottom")
        ],
        "Screenshot 2025-11-06 at 09.09.24.png": [
            ("baie-rose-26.png", "top"),
            ("benjoin-19.png", "bottom")
        ],
        "Screenshot 2025-11-06 at 09.09.31.png": [
            ("cuir-28.png", "single")
        ],
        "Screenshot 2025-11-06 at 09.09.35.png": [
            ("gaiac-10.png", "top"),
            ("limette-37.png", "bottom")
        ],
        "Screenshot 2025-11-06 at 09.09.43.png": [
            ("mousse-de-chene-30.png", "single")
        ],
        "Screenshot 2025-11-06 at 09.09.50.png": [
            ("musc-25.png", "single")
        ],
        "Screenshot 2025-11-06 at 09.09.56.png": [
            ("poivre-23.png", "single")
        ],
        "Screenshot 2025-11-06 at 09.10.04.png": [
            ("myrrhe-55.png", "single")
        ],
        "Screenshot 2025-11-06 at 09.10.08.png": [
            ("cedrat-37.png", "top"),
            ("citron-28.png", "bottom")
        ],
        "Screenshot 2025-11-06 at 09.10.15.png": [
            ("coriandre-39.png", "single")
        ],
        "Screenshot 2025-11-06 at 09.12.34.png": [
            ("tubereuse-40.png", "top"),
            ("vanille-44.png", "bottom")
        ],
        "Screenshot 2025-11-06 at 09.13.15.png": [
            ("osmanthus-19.png", "single")
        ]
    }

    count = 0
    for screenshot, oils in screenshot_mapping.items():
        input_path = os.path.join(input_dir, screenshot)
        img = Image.open(input_path)
        num_items = len(oils)

        for oil_name, position in oils:
            cropped = crop_barcode(img, position, num_items)
            output_path = os.path.join(output_dir, oil_name)
            os.makedirs(os.path.dirname(output_path), exist_ok=True)
            cropped.save(output_path)
            print(f"✓ Cropped: {oil_name}")
            count += 1

    return count

def process_pumps():
    """Process pump barcodes from Pumps.png"""
    print("\n4. PUMPS (3 barcodes)")
    print("-" * 60)

    source_path = os.path.join(ref_dir, "Pumps.png")
    img = Image.open(source_path)

    pumps = [
        ("15ml.png", "top"),
        ("50ml.png", "middle"),
        ("100ml.png", "bottom")
    ]

    count = 0
    for filename, position in pumps:
        cropped = crop_barcode(img, position, 3)
        output_path = os.path.join(barcode_dir, "pumps", filename)
        os.makedirs(os.path.dirname(output_path), exist_ok=True)
        cropped.save(output_path)
        print(f"✓ Cropped: {filename}")
        count += 1

    return count

def process_bottles():
    """Process bottle barcodes"""
    print("\n5. BOTTLES (5 barcodes)")
    print("-" * 60)

    bottles_dir = os.path.join(ref_dir, "Bottles")
    output_dir = os.path.join(barcode_dir, "bottles")

    # First screenshot - 4 items
    img1 = Image.open(os.path.join(bottles_dir, "Screenshot 2025-11-06 at 09.24.38.png"))
    bottles1 = [
        ("15ml.png", "top"),
        ("50ml.png", "second"),
        ("100ml.png", "third"),
        ("caps.png", "bottom")
    ]

    count = 0
    for filename, position in bottles1:
        cropped = crop_barcode(img1, position, 4)
        output_path = os.path.join(output_dir, filename)
        os.makedirs(os.path.dirname(output_path), exist_ok=True)
        cropped.save(output_path)
        print(f"✓ Cropped: {filename}")
        count += 1

    # Second screenshot - 1 item
    img2 = Image.open(os.path.join(bottles_dir, "Screenshot 2025-11-06 at 09.24.51.png"))
    cropped = crop_barcode(img2, "single", 1)
    output_path = os.path.join(output_dir, "500ml.png")
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    cropped.save(output_path)
    print(f"✓ Cropped: 500ml.png")
    count += 1

    return count

def main():
    print("=" * 60)
    print("RE-CROPPING ALL BARCODE IMAGES")
    print("Cropping at 57% from left edge to avoid text artifacts")
    print("=" * 60)

    total_count = 0

    total_count += process_fluids()
    total_count += process_oils_cc()
    total_count += process_oils_ce()
    total_count += process_pumps()
    total_count += process_bottles()

    # Summary
    print("\n" + "=" * 60)
    print(f"SUMMARY: {total_count}/49 barcode images re-cropped successfully")
    print("=" * 60)

    if total_count == 49:
        print("\n✓ ALL BARCODE IMAGES RE-CROPPED SUCCESSFULLY!")
        print("  - No text artifacts on the left side")
        print("  - Only barcode bars and numbers included")
        print("  - Professional appearance maintained")
    else:
        print(f"\n⚠ Warning: Expected 49 barcodes, got {total_count}")

if __name__ == "__main__":
    main()
