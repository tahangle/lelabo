#!/usr/bin/env python3
"""
Crop barcode images from Classic Collection oil screenshots.
Each screenshot may contain 1-3 oils stacked vertically.
"""

from PIL import Image
import os

# Base directories
input_dir = "/Users/caterinatahan/Documents/GitHub/LeLabo/References/2nd Page/Oils CC"
output_dir = "/Users/caterinatahan/Documents/GitHub/LeLabo/barcodes/oils-cc"

# Mapping of screenshots to their oils
# Format: filename -> [(oil_name, position)]
# position: 'single', 'top', 'middle', 'bottom'
screenshot_mapping = {
    "Screenshot 2025-11-06 at 09.11.26.png": [
        ("baie-19", "single")
    ],
    "Screenshot 2025-11-06 at 09.11.30.png": [
        ("ambrette-9", "top"),
        ("another-13", "bottom")
    ],
    "Screenshot 2025-11-06 at 09.11.36.png": [
        ("bergamote-22", "single")
    ],
    "Screenshot 2025-11-06 at 09.11.42.png": [
        ("fleur-oranger-27", "single")
    ],
    "Screenshot 2025-11-06 at 09.11.48.png": [
        ("iris-39", "top"),
        ("jasmin-17", "middle"),
        ("labdanum-18", "bottom")
    ],
    "Screenshot 2025-11-06 at 09.11.52.png": [
        ("lys-41", "single")
    ],
    "Screenshot 2025-11-06 at 09.12.01.png": [
        ("neroli-36", "top"),
        ("oud-27", "middle"),
        ("patchouli-24", "bottom")
    ],
    "Screenshot 2025-11-06 at 09.12.04.png": [
        ("rose-31", "single")
    ],
    "Screenshot 2025-11-06 at 09.12.10.png": [
        ("santal-33", "top"),
        ("the-noir-29", "middle"),
        ("tonka-25", "bottom")
    ],
    "Screenshot 2025-11-06 at 09.12.53.png": [
        ("vetiver-46", "top"),
        ("ylang-49", "bottom")
    ],
    "Screenshot 2025-11-06 at 09.12.57.png": [
        ("the-matcha-26", "single")
    ],
    "Screenshot 2025-11-06 at 09.13.01.png": [
        ("eucalyptus-20", "top"),
        ("lavande-31", "bottom")
    ]
}

def crop_barcode(img, position, num_items):
    """
    Crop the right half (barcode portion) based on position in the image.

    Args:
        img: PIL Image object
        position: 'single', 'top', 'middle', or 'bottom'
        num_items: total number of oils in the image

    Returns:
        Cropped PIL Image
    """
    width, height = img.size

    # Calculate horizontal crop - right half
    left = width // 2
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

    return img.crop((left, top, right, bottom))

def process_screenshots():
    """Process all screenshots and save cropped barcodes."""

    # Create output directory if it doesn't exist
    os.makedirs(output_dir, exist_ok=True)

    processed = []

    for screenshot, oils in screenshot_mapping.items():
        input_path = os.path.join(input_dir, screenshot)

        # Open the image
        img = Image.open(input_path)

        num_items = len(oils)

        for oil_name, position in oils:
            # Crop the barcode portion
            cropped = crop_barcode(img, position, num_items)

            # Save the cropped image
            output_filename = f"{oil_name}.png"
            output_path = os.path.join(output_dir, output_filename)
            cropped.save(output_path)

            processed.append(output_filename)
            print(f"Saved: {output_filename} (from {screenshot}, position: {position})")

    return processed

if __name__ == "__main__":
    print("Processing Classic Collection oil barcode images...")
    print()

    processed_files = process_screenshots()

    print()
    print(f"Successfully processed {len(processed_files)} barcode images:")
    for filename in sorted(processed_files):
        print(f"  - {filename}")
