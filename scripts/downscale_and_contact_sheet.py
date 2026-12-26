import os
import sys
from PIL import Image

src_dir = "mobile/ready-for-khamsat/1700x970"
out_dir_800 = "mobile/ready-for-khamsat/800x470"
root_ready = "mobile/ready-for-khamsat"
mobile_dir = "mobile"

os.makedirs(out_dir_800, exist_ok=True)

files = [
    ("00-cover-1700x970", "00-cover-800x470"),
    ("01-dashboard-1700x970", "01-dashboard-800x470"),
    ("02-work-orders-1700x970", "02-work-orders-800x470"),
    ("03-inspections-1700x970", "03-inspections-800x470"),
    ("04-inventory-1700x970", "04-inventory-800x470"),
    ("05-journey-1700x970", "05-journey-800x470"),
    ("06-vehicles-1700x970", "06-vehicles-800x470"),
]

print("Generating 800x470 downscaled versions...")
for base_in, base_out in files:
    jpg_in = os.path.join(src_dir, base_in + ".jpg")
    png_in = os.path.join(src_dir, base_in + ".png")
    
    if os.path.exists(jpg_in):
        im = Image.open(jpg_in)
        im_resized = im.resize((800, 470), Image.Resampling.LANCZOS)
        out_jpg = os.path.join(out_dir_800, base_out + ".jpg")
        im_resized.save(out_jpg, "JPEG", quality=90, optimize=True)
        # copy to root_ready and mobile
        im_resized.save(os.path.join(root_ready, base_out + ".jpg"), "JPEG", quality=90)
        im_resized.save(os.path.join(mobile_dir, base_out + ".jpg"), "JPEG", quality=90)
        print(f"Created {base_out}.jpg: {os.path.getsize(out_jpg)/1024:.1f} KB")

    if os.path.exists(png_in):
        im_png = Image.open(png_in)
        im_png_resized = im_png.resize((800, 470), Image.Resampling.LANCZOS)
        out_png = os.path.join(out_dir_800, base_out + ".png")
        im_png_resized.save(out_png, "PNG", optimize=True)
        im_png_resized.save(os.path.join(root_ready, base_out + ".png"), "PNG")
        im_png_resized.save(os.path.join(mobile_dir, base_out + ".png"), "PNG")
        print(f"Created {base_out}.png: {os.path.getsize(out_png)/1024:.1f} KB")

# Now create contact sheet for visual inspection
print("Creating lightweight inspection contact sheet...")
preview_files = [
    os.path.join(out_dir_800, "00-cover-800x470.jpg"),
    os.path.join(out_dir_800, "01-dashboard-800x470.jpg"),
    os.path.join(out_dir_800, "02-work-orders-800x470.jpg"),
    os.path.join(out_dir_800, "03-inspections-800x470.jpg"),
    os.path.join(out_dir_800, "04-inventory-800x470.jpg"),
    os.path.join(out_dir_800, "05-journey-800x470.jpg"),
]

# Grid of 2 cols x 3 rows
thumb_w = 400
thumb_h = 235
cols = 2
rows = 3
grid = Image.new("RGB", (thumb_w * cols + 20, thumb_h * rows + 20), color=(10, 15, 25))

for idx, p in enumerate(preview_files):
    if os.path.exists(p):
        img = Image.open(p)
        t = img.resize((thumb_w, thumb_h), Image.Resampling.LANCZOS)
        c = idx % cols
        r = idx // cols
        grid.paste(t, (10 + c * thumb_w, 10 + r * thumb_h))

contact_path = "mobile/khamsat-final-clean-contact.jpg"
grid.save(contact_path, "JPEG", quality=80)
print(f"Contact sheet saved to {contact_path}: {os.path.getsize(contact_path)/1024:.1f} KB")

