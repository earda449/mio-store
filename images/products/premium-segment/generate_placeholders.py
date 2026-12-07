import sys
import subprocess
import os

# Ensure pillow is installed
try:
    from PIL import Image, ImageDraw, ImageFont, ImageFilter
except ImportError:
    print("Pillow not found. Installing...")
    subprocess.check_call([sys.executable, "-m", "pip", "install", "pillow"])
    from PIL import Image, ImageDraw, ImageFont, ImageFilter

def create_gradient_elipse(draw, center, radius, color1, color2):
    # Draw a soft radial glow
    for r in range(radius, 0, -5):
        alpha = int(255 * (1 - r / radius) * 0.15)
        fill_color = color1 + (alpha,)
        draw.ellipse([center[0]-r, center[1]-r, center[0]+r, center[1]+r], fill=fill_color)

def draw_handbag(draw, center, color, gold_detail=False):
    cx, cy = center
    # Draw handle
    draw.arc([cx - 100, cy - 200, cx + 100, cy], 180, 360, fill=color, width=16)
    # Draw bag body (trapezoid / rounded rect)
    points = [
        (cx - 150, cy - 50),  # Top-left
        (cx + 150, cy - 50),  # Top-right
        (cx + 180, cy + 150), # Bottom-right
        (cx - 180, cy + 150)  # Bottom-left
    ]
    draw.polygon(points, fill=color)
    # Draw top flap or rim
    draw.rounded_rectangle([cx - 140, cy - 60, cx + 140, cy - 30], radius=10, fill=color)
    
    if gold_detail:
        # Draw gold emblem
        gold_color = (212, 175, 55) # Gold
        draw.ellipse([cx - 20, cy + 30, cx + 20, cy + 70], fill=gold_color)
        draw.ellipse([cx - 12, cy + 38, cx + 12, cy + 62], fill=color)

def draw_duffle(draw, center, color):
    cx, cy = center
    # Draw duffle body (wide rounded rect)
    draw.rounded_rectangle([cx - 220, cy - 100, cx + 220, cy + 120], radius=40, fill=color)
    # Draw side pockets
    draw.rounded_rectangle([cx - 240, cy - 50, cx - 220, cy + 80], radius=10, fill=color)
    draw.rounded_rectangle([cx + 220, cy - 50, cx + 240, cy + 80], radius=10, fill=color)
    # Draw straps
    draw.rectangle([cx - 100, cy - 100, cx - 70, cy + 120], fill=(40, 20, 10))
    draw.rectangle([cx + 70, cy - 100, cx + 100, cy + 120], fill=(40, 20, 10))
    # Handles
    draw.arc([cx - 110, cy - 180, cx - 60, cy - 90], 180, 360, fill=(40, 20, 10), width=12)
    draw.arc([cx + 60, cy - 180, cx + 110, cy - 90], 180, 360, fill=(40, 20, 10), width=12)

def draw_backpack(draw, center, color):
    cx, cy = center
    # Draw backpack body (tall dome)
    draw.rounded_rectangle([cx - 140, cy - 180, cx + 140, cy + 150], radius=50, fill=color)
    # Top loop handle
    draw.arc([cx - 40, cy - 210, cx + 40, cy - 170], 180, 360, fill=(30, 30, 30), width=10)
    # Front pocket
    draw.rounded_rectangle([cx - 110, cy + 10, cx + 110, cy + 120], radius=20, fill=(int(color[0]*0.8), int(color[1]*0.8), int(color[2]*0.8)))
    # Logo patch
    draw.rectangle([cx - 25, cy + 40, cx + 25, cy + 70], fill=(212, 175, 55))

def draw_clutch(draw, center, color):
    cx, cy = center
    # Clutch body (sleek envelope)
    draw.rectangle([cx - 180, cy - 80, cx + 180, cy + 80], fill=color)
    # Triangular flap
    draw.polygon([(cx - 180, cy - 80), (cx + 180, cy - 80), (cx, cy + 10)], fill=(int(color[0]*0.9), int(color[1]*0.9), int(color[2]*0.9)))
    # Gold clasp
    draw.ellipse([cx - 15, cy + 2, cx + 15, cy + 32], fill=(212, 175, 55))

def draw_shoulder_bag(draw, center, color):
    cx, cy = center
    # Draw long shoulder strap
    draw.arc([cx - 120, cy - 250, cx + 120, cy + 50], 180, 360, fill=color, width=8)
    # Slouchy body
    points = []
    for x in range(-160, 161, 20):
        # Create a curved top and bottom
        y_top = cy - 30 + (x**2) // 1000
        points.append((cx + x, y_top))
    for x in range(160, -161, -20):
        y_bottom = cy + 130 - (x**2) // 2000
        points.append((cx + x, y_bottom))
    draw.polygon(points, fill=color)

def generate_placeholder(filename, name, description, category, color_rgb, bag_type):
    # Studio size
    img = Image.new("RGB", (1024, 1024), "white")
    draw = ImageDraw.Draw(img)
    
    # 1. Soft shadow/glow underneath the bag
    draw_shadow = ImageDraw.Draw(img, "RGBA")
    create_gradient_elipse(draw_shadow, (512, 750), 300, (150, 150, 150), (255, 255, 255))
    
    # 2. Draw the specific bag silhouette based on type
    if bag_type == "handbag":
        draw_handbag(draw, (512, 500), color_rgb, gold_detail=True)
    elif bag_type == "duffle":
        draw_duffle(draw, (512, 500), color_rgb)
    elif bag_type == "backpack":
        draw_backpack(draw, (512, 500), color_rgb)
    elif bag_type == "clutch":
        draw_clutch(draw, (512, 500), color_rgb)
    elif bag_type == "shoulder":
        draw_shoulder_bag(draw, (512, 500), color_rgb)
    
    # 3. Add text labeling (Premium Minimalist style)
    try:
        # Load system fonts if possible, else default to default_font
        font_title = ImageFont.truetype("Georgia.ttf", 40)
        font_sub = ImageFont.truetype("Helvetica.ttf", 20)
        font_label = ImageFont.truetype("Helvetica-Bold.ttf", 16)
    except IOError:
        font_title = ImageFont.load_default()
        font_sub = ImageFont.load_default()
        font_label = ImageFont.load_default()
        
    # draw texts
    draw.text((512, 820), name.upper(), fill=(20, 20, 20), anchor="mm", font=font_title)
    draw.text((512, 875), description, fill=(100, 100, 100), anchor="mm", font=font_sub)
    draw.text((512, 920), "PREMIUM SEGMENT PLACEHOLDER", fill=(212, 175, 55), anchor="mm", font=font_label)
    
    # Add a thin elegant gold-ish border
    draw.rectangle([20, 20, 1004, 1004], outline=(220, 200, 150), width=2)
    
    img.save(filename, "JPEG", quality=95)
    print(f"Generated {filename}")

if __name__ == "__main__":
    dest_dir = "/Users/ardaborekci/Desktop/Mio site proje/images/products/premium-segment"
    os.makedirs(dest_dir, exist_ok=True)
    
    # Products to generate (bags 3 to 10)
    products_to_gen = [
        {
            "id": 3,
            "name": "Grand Sovereign Evrak Çantası",
            "desc": "Navy blue Saffiano leather executive business bag",
            "color": (25, 40, 75), # Navy blue
            "type": "handbag"
        },
        {
            "id": 4,
            "name": "Elysian Süet Omuz Çantası",
            "desc": "Terracotta brown premium Italian suede slouchy shoulder bag",
            "color": (180, 90, 60), # Terracotta brown
            "type": "shoulder"
        },
        {
            "id": 5,
            "name": "Royal Gold Detaylı Gece Çantası",
            "desc": "Black satin and gold-plated hardware evening clutch",
            "color": (15, 15, 15), # Black
            "type": "clutch"
        },
        {
            "id": 6,
            "name": "Imperial Hakiki Deri Sırt Çantası",
            "desc": "Charcoal grey premium leather urban backpack",
            "color": (60, 60, 65), # Charcoal grey
            "type": "backpack"
        },
        {
            "id": 7,
            "name": "Monarch Sınırlı Üretim Çanta",
            "desc": "Monarch mahogany handcrafted veg-tanned leather designer bag",
            "color": (100, 30, 25), # Mahogany
            "type": "handbag"
        },
        {
            "id": 8,
            "name": "Saint Germain Zincirli Deri Çanta",
            "desc": "Black quilted lambskin classic chain flap shoulder bag",
            "color": (20, 20, 20), # Black
            "type": "shoulder"
        },
        {
            "id": 9,
            "name": "Venetian El Yapımı Deri Çanta",
            "desc": "Olive green woven leather Venetian intrecciato handbag",
            "color": (85, 95, 65), # Olive green
            "type": "handbag"
        },
        {
            "id": 10,
            "name": "Renaissance Vintage Çanta",
            "desc": "Tan vintage distressed heritage leather handbag",
            "color": (185, 135, 80), # Tan
            "type": "handbag"
        }
    ]
    
    for prod in products_to_gen:
        path = os.path.join(dest_dir, f"bag-{prod['id']}.jpg")
        generate_placeholder(path, prod["name"], prod["desc"], "Premium", prod["color"], prod["type"])
