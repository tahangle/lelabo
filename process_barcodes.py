#!/usr/bin/env python3
from PIL import Image
import os

def crop_barcode_right_half(image, y_start, y_end):
    """Crop the right half of a barcode from the image"""
    width, height = image.size
    # Take the right half of the image
    x_start = width // 2
    cropped = image.crop((x_start, y_start, width, y_end))
    return cropped

def process_pumps():
    """Process the pumps image - 3 pumps stacked vertically"""
    print("Processing pumps...")
    img = Image.open("/Users/caterinatahan/Documents/GitHub/LeLabo/References/Pumps.png")
    width, height = img.size

    # Divide into thirds
    third_height = height // 3

    # Top third - 15ml
    barcode_15ml = crop_barcode_right_half(img, 0, third_height)
    barcode_15ml.save("/Users/caterinatahan/Documents/GitHub/LeLabo/barcodes/pumps/15ml.png")
    print("  Saved: pumps/15ml.png")

    # Middle third - 50ml
    barcode_50ml = crop_barcode_right_half(img, third_height, 2 * third_height)
    barcode_50ml.save("/Users/caterinatahan/Documents/GitHub/LeLabo/barcodes/pumps/50ml.png")
    print("  Saved: pumps/50ml.png")

    # Bottom third - 100ml
    barcode_100ml = crop_barcode_right_half(img, 2 * third_height, height)
    barcode_100ml.save("/Users/caterinatahan/Documents/GitHub/LeLabo/barcodes/pumps/100ml.png")
    print("  Saved: pumps/100ml.png")

def process_bottles():
    """Process the bottles images"""
    print("\nProcessing bottles...")

    # First screenshot - 4 items (50ml, 500ml, 100ml, Caps)
    img1 = Image.open("/Users/caterinatahan/Documents/GitHub/LeLabo/References/Bottles/Screenshot 2025-11-06 at 09.24.38.png")
    width1, height1 = img1.size
    quarter_height = height1 // 4

    # 50ml (top quarter)
    barcode_50ml = crop_barcode_right_half(img1, 0, quarter_height)
    barcode_50ml.save("/Users/caterinatahan/Documents/GitHub/LeLabo/barcodes/bottles/50ml.png")
    print("  Saved: bottles/50ml.png")

    # 500ml (second quarter)
    barcode_500ml = crop_barcode_right_half(img1, quarter_height, 2 * quarter_height)
    barcode_500ml.save("/Users/caterinatahan/Documents/GitHub/LeLabo/barcodes/bottles/500ml.png")
    print("  Saved: bottles/500ml.png")

    # 100ml (third quarter)
    barcode_100ml = crop_barcode_right_half(img1, 2 * quarter_height, 3 * quarter_height)
    barcode_100ml.save("/Users/caterinatahan/Documents/GitHub/LeLabo/barcodes/bottles/100ml.png")
    print("  Saved: bottles/100ml.png")

    # Caps (fourth quarter)
    barcode_caps = crop_barcode_right_half(img1, 3 * quarter_height, height1)
    barcode_caps.save("/Users/caterinatahan/Documents/GitHub/LeLabo/barcodes/bottles/caps.png")
    print("  Saved: bottles/caps.png")

    # Second screenshot - 1 item (15ml)
    img2 = Image.open("/Users/caterinatahan/Documents/GitHub/LeLabo/References/Bottles/Screenshot 2025-11-06 at 09.24.51.png")
    width2, height2 = img2.size

    # 15ml (entire image)
    barcode_15ml = crop_barcode_right_half(img2, 0, height2)
    barcode_15ml.save("/Users/caterinatahan/Documents/GitHub/LeLabo/barcodes/bottles/15ml.png")
    print("  Saved: bottles/15ml.png")

if __name__ == "__main__":
    print("Starting barcode processing...\n")
    process_pumps()
    process_bottles()
    print("\n" + "="*50)
    print("Processing complete!")
    print("="*50)
    print("\nSummary:")
    print("  PUMPS (3 files):")
    print("    - barcodes/pumps/15ml.png")
    print("    - barcodes/pumps/50ml.png")
    print("    - barcodes/pumps/100ml.png")
    print("\n  BOTTLES (5 files):")
    print("    - barcodes/bottles/15ml.png")
    print("    - barcodes/bottles/50ml.png")
    print("    - barcodes/bottles/100ml.png")
    print("    - barcodes/bottles/500ml.png")
    print("    - barcodes/bottles/caps.png")
    print("\nTotal: 8 barcode images saved")
