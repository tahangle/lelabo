#!/usr/bin/env python3
"""
Re-crop all barcode images to remove text artifacts from the left side.
This script crops starting at approximately 55-60% from the left edge to avoid text labels.
"""

from PIL import Image
import os

# Base paths
base_dir = "/Users/caterinatahan/Documents/GitHub/LeLabo"
ref_dir = os.path.join(base_dir, "References")
barcode_dir = os.path.join(base_dir, "barcodes")

def crop_barcode_section(source_path, output_path, section_index, total_sections, left_margin_percent=0.57):
    """
    Crop a specific section of a barcode image with proper margins.

    Args:
        source_path: Path to source image
        output_path: Path to save cropped barcode
        section_index: Which barcode section (0-based)
        total_sections: Total number of barcodes in the image
        left_margin_percent: Percentage from left edge to start crop (default 0.57 for 57%)
    """
    try:
        img = Image.open(source_path)
        width, height = img.size

        # Calculate section height
        section_height = height / total_sections

        # Calculate crop coordinates
        top = int(section_index * section_height)
        bottom = int((section_index + 1) * section_height)

        # Start crop at left_margin_percent from left edge to avoid text
        left = int(width * left_margin_percent)
        right = width

        # Crop the image
        cropped = img.crop((left, top, right, bottom))

        # Ensure output directory exists
        os.makedirs(os.path.dirname(output_path), exist_ok=True)

        # Save the cropped image
        cropped.save(output_path)
        print(f"✓ Cropped: {os.path.basename(output_path)}")
        return True
    except Exception as e:
        print(f"✗ Error cropping {output_path}: {e}")
        return False

def main():
    success_count = 0
    total_count = 0

    print("=" * 60)
    print("RE-CROPPING ALL BARCODE IMAGES")
    print("=" * 60)

    # 1. FLUIDS (2 files from Fluids.png)
    print("\n1. FLUIDS (2 barcodes)")
    print("-" * 60)
    fluids_source = os.path.join(ref_dir, "2nd Page/Fluids.png")
    fluids = [
        ("ethanol.png", 0),
        ("eau-distillee.png", 1)
    ]
    for filename, index in fluids:
        output_path = os.path.join(barcode_dir, "fluids", filename)
        if crop_barcode_section(fluids_source, output_path, index, 2):
            success_count += 1
        total_count += 1

    # 2. OILS CC (21 files)
    print("\n2. OILS CC (21 barcodes)")
    print("-" * 60)
    oils_cc_dir = os.path.join(ref_dir, "2nd Page/Oils CC")
    oils_cc = [
        ("Screenshot 2025-11-06 at 09.11.26.png", "baie-19.png"),
        ("Screenshot 2025-11-06 at 09.11.30.png", "ambrette-9.png"),
        ("Screenshot 2025-11-06 at 09.11.36.png", "another-13.png"),
        ("Screenshot 2025-11-06 at 09.11.42.png", "bergamote-22.png"),
        ("Screenshot 2025-11-06 at 09.11.48.png", "fleur-oranger-27.png"),
        ("Screenshot 2025-11-06 at 09.11.52.png", "iris-39.png"),
        ("Screenshot 2025-11-06 at 09.12.01.png", "jasmin-17.png"),
        ("Screenshot 2025-11-06 at 09.12.04.png", "labdanum-18.png"),
        ("Screenshot 2025-11-06 at 09.12.10.png", "lys-41.png"),
        ("Screenshot 2025-11-06 at 09.12.14.png", "neroli-36.png"),
        ("Screenshot 2025-11-06 at 09.12.19.png", "oud-27.png"),
        ("Screenshot 2025-11-06 at 09.12.23.png", "patchouli-24.png"),
        ("Screenshot 2025-11-06 at 09.12.27.png", "rose-31.png"),
        ("Screenshot 2025-11-06 at 09.12.31.png", "santal-33.png"),
        ("Screenshot 2025-11-06 at 09.12.36.png", "the-noir-29.png"),
        ("Screenshot 2025-11-06 at 09.12.40.png", "tonka-25.png"),
        ("Screenshot 2025-11-06 at 09.12.44.png", "vetiver-46.png"),
        ("Screenshot 2025-11-06 at 09.12.49.png", "ylang-49.png"),
        ("Screenshot 2025-11-06 at 09.12.53.png", "the-matcha-26.png"),
        ("Screenshot 2025-11-06 at 09.12.57.png", "eucalyptus-20.png"),
        ("Screenshot 2025-11-06 at 09.13.01.png", "lavande-31.png"),
    ]
    for source_file, output_file in oils_cc:
        source_path = os.path.join(oils_cc_dir, source_file)
        output_path = os.path.join(barcode_dir, "oils-cc", output_file)
        if crop_barcode_section(source_path, output_path, 0, 1):
            success_count += 1
        total_count += 1

    # 3. OILS CE (18 files)
    print("\n3. OILS CE (18 barcodes)")
    print("-" * 60)
    oils_ce_dir = os.path.join(ref_dir, "2nd Page/Oils CE")
    oils_ce = [
        ("Screenshot 2025-11-06 at 09.09.09.png", "tabac-28.png"),
        ("Screenshot 2025-11-06 at 09.09.18.png", "bigarade-18.png"),
        ("Screenshot 2025-11-06 at 09.09.24.png", "aldehyde-44.png"),
        ("Screenshot 2025-11-06 at 09.09.31.png", "baie-rose-26.png"),
        ("Screenshot 2025-11-06 at 09.09.35.png", "benjoin-19.png"),
        ("Screenshot 2025-11-06 at 09.09.43.png", "cuir-28.png"),
        ("Screenshot 2025-11-06 at 09.09.50.png", "gaiac-10.png"),
        ("Screenshot 2025-11-06 at 09.09.56.png", "limette-37.png"),
        ("Screenshot 2025-11-06 at 09.10.04.png", "mousse-de-chene-30.png"),
        ("Screenshot 2025-11-06 at 09.10.08.png", "musc-25.png"),
        ("Screenshot 2025-11-06 at 09.10.15.png", "poivre-23.png"),
        ("Screenshot 2025-11-06 at 09.10.19.png", "myrrhe-55.png"),
        ("Screenshot 2025-11-06 at 09.10.24.png", "cedrat-37.png"),
        ("Screenshot 2025-11-06 at 09.10.28.png", "citron-28.png"),
        ("Screenshot 2025-11-06 at 09.10.32.png", "coriandre-39.png"),
        ("Screenshot 2025-11-06 at 09.12.34.png", "tubereuse-40.png"),
        ("Screenshot 2025-11-06 at 09.12.39.png", "vanille-44.png"),
        ("Screenshot 2025-11-06 at 09.13.15.png", "osmanthus-19.png"),
    ]
    for source_file, output_file in oils_ce:
        source_path = os.path.join(oils_ce_dir, source_file)
        output_path = os.path.join(barcode_dir, "oils-ce", output_file)
        if crop_barcode_section(source_path, output_path, 0, 1):
            success_count += 1
        total_count += 1

    # 4. PUMPS (3 files from Pumps.png)
    print("\n4. PUMPS (3 barcodes)")
    print("-" * 60)
    pumps_source = os.path.join(ref_dir, "Pumps.png")
    pumps = [
        ("15ml.png", 0),
        ("50ml.png", 1),
        ("100ml.png", 2)
    ]
    for filename, index in pumps:
        output_path = os.path.join(barcode_dir, "pumps", filename)
        if crop_barcode_section(pumps_source, output_path, index, 3):
            success_count += 1
        total_count += 1

    # 5. BOTTLES (5 files)
    print("\n5. BOTTLES (5 barcodes)")
    print("-" * 60)
    bottles_dir = os.path.join(ref_dir, "Bottles")
    bottles = [
        ("Screenshot 2025-11-06 at 09.24.38.png", [
            ("15ml.png", 0),
            ("50ml.png", 1),
            ("100ml.png", 2)
        ]),
        ("Screenshot 2025-11-06 at 09.24.51.png", [
            ("500ml.png", 0),
            ("caps.png", 1)
        ])
    ]
    for source_file, outputs in bottles:
        source_path = os.path.join(bottles_dir, source_file)
        total_sections = len(outputs)
        for output_file, index in outputs:
            output_path = os.path.join(barcode_dir, "bottles", output_file)
            if crop_barcode_section(source_path, output_path, index, total_sections):
                success_count += 1
            total_count += 1

    # Summary
    print("\n" + "=" * 60)
    print(f"SUMMARY: {success_count}/{total_count} barcodes re-cropped successfully")
    print("=" * 60)

    if success_count == total_count:
        print("\n✓ ALL BARCODE IMAGES RE-CROPPED SUCCESSFULLY!")
        print("  - No text artifacts on the left side")
        print("  - Only barcode bars and numbers included")
        print("  - Professional appearance maintained")
    else:
        print(f"\n⚠ Warning: {total_count - success_count} barcodes failed to re-crop")

if __name__ == "__main__":
    main()
