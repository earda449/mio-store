import sys
import subprocess
import os

try:
    from PIL import Image, ImageDraw, ImageFont
except ImportError:
    print("Pillow not found. Installing...")
    subprocess.check_call([sys.executable, "-m", "pip", "install", "pillow"])
    from PIL import Image, ImageDraw, ImageFont

def create_gradient_elipse(draw, center, radius, color1, color2):
    # Draw a soft radial glow for shadow
    for r in range(radius, 0, -5):
        alpha = int(255 * (1 - r / radius) * 0.12)
        fill_color = color1 + (alpha,)
        draw.ellipse([center[0]-r, center[1]-r, center[0]+r, center[1]+r], fill=fill_color)

def draw_fanny_pack(draw, center, color):
    cx, cy = center
    # Draw waist belt
    draw.line([cx - 240, cy, cx + 240, cy], fill=(60, 60, 60), width=24)
    # Draw bag body (curved banana shape)
    points = []
    # top curve
    for x in range(-160, 161, 20):
        y = cy - 40 - (x**2) // 4000
        points.append((cx + x, y))
    # bottom curve
    for x in range(160, -161, -20):
        y = cy + 60 + (x**2) // 1000
        points.append((cx + x, y))
    draw.polygon(points, fill=color)
    # Zipper line
    draw.arc([cx - 130, cy - 30, cx + 130, cy + 20], 180, 360, fill=(30, 30, 30), width=4)

def draw_quilted_crossbody(draw, center, color):
    cx, cy = center
    # Draw long thin strap crossing from top-left
    draw.line([cx - 200, cy - 250, cx + 150, cy + 150], fill=(40, 40, 40), width=8)
    
    # Draw puffy quilted body
    # Draw main rectangle
    draw.rounded_rectangle([cx - 150, cy - 100, cx + 150, cy + 120], radius=30, fill=color)
    
    # Draw quilt lines (diagonal lines across the body)
    # Draw lines on a separate layer or directly
    for offset in range(-200, 200, 40):
        # top-left to bottom-right lines, clipped to rect
        # For simplicity, we can draw them with slightly darker/lighter color
        line_color = (int(color[0]*0.9), int(color[1]*0.9), int(color[2]*0.9))
        draw.line([cx - 150, cy - 100 + offset, cx + 150, cy - 100 + offset + 150], fill=line_color, width=2)
        draw.line([cx + 150, cy - 100 + offset, cx - 150, cy - 100 + offset + 150], fill=line_color, width=2)

def draw_adventure_backpack(draw, center, color):
    cx, cy = center
    # Main body
    draw.rounded_rectangle([cx - 130, cy - 180, cx + 130, cy + 160], radius=35, fill=color)
    # Top flap
    draw.rounded_rectangle([cx - 135, cy - 190, cx + 135, cy - 100], radius=20, fill=(int(color[0]*0.85), int(color[1]*0.85), int(color[2]*0.85)))
    # Two vertical straps with buckles
    draw.rectangle([cx - 70, cy - 100, cx - 50, cy + 160], fill=(60, 50, 40))
    draw.rectangle([cx + 50, cy - 100, cx + 70, cy + 160], fill=(60, 50, 40))
    # Buckles (gold/brass)
    draw.rectangle([cx - 75, cy + 20, cx - 45, cy + 45], fill=(212, 175, 55))
    draw.rectangle([cx + 45, cy + 20, cx + 75, cy + 45], fill=(212, 175, 55))
    # Front pocket
    draw.rounded_rectangle([cx - 100, cy + 60, cx + 100, cy + 140], radius=15, fill=(int(color[0]*0.8), int(color[1]*0.8), int(color[2]*0.8)))

def draw_drawstring_bag(draw, center, color):
    cx, cy = center
    # Shoulder strap
    draw.arc([cx - 100, cy - 250, cx + 100, cy], 180, 360, fill=(40, 20, 20), width=10)
    # Draw bucket/büzgülü body
    points = [
        (cx - 120, cy - 80), # Top left
        (cx + 120, cy - 80), # Top right
        (cx + 140, cy + 150), # Bottom right
        (cx - 140, cy + 150) # Bottom left
    ]
    draw.polygon(points, fill=color)
    # Draw drawstring top folds (scrunch effect)
    draw.ellipse([cx - 120, cy - 95, cx + 120, cy - 65], fill=(int(color[0]*0.8), int(color[1]*0.8), int(color[2]*0.8)))
    # Draw string knots hanging down
    draw.line([cx, cy - 80, cx - 30, cy + 30], fill=(220, 220, 220), width=4)
    draw.line([cx, cy - 80, cx + 30, cy + 30], fill=(220, 220, 220), width=4)
    draw.ellipse([cx - 35, cy + 25, cx - 25, cy + 35], fill=(212, 175, 55))
    draw.ellipse([cx + 25, cy + 25, cx + 35, cy + 35], fill=(212, 175, 55))

def draw_minimalist_shoulder(draw, center, color):
    cx, cy = center
    # Shoulder strap (semi-circle)
    draw.arc([cx - 110, cy - 200, cx + 110, cy - 20], 180, 360, fill=color, width=12)
    # Sleek structured body
    draw.rounded_rectangle([cx - 150, cy - 30, cx + 150, cy + 130], radius=15, fill=color)
    # Front metal clasp
    draw.rectangle([cx - 15, cy + 30, cx + 15, cy + 50], fill=(200, 200, 200))

def draw_duffle(draw, center, color):
    cx, cy = center
    # Duffle body
    draw.rounded_rectangle([cx - 210, cy - 90, cx + 210, cy + 110], radius=45, fill=color)
    # Carry straps
    draw.rectangle([cx - 90, cy - 90, cx - 65, cy + 110], fill=(30, 30, 35))
    draw.rectangle([cx + 65, cy - 90, cx + 90, cy + 110], fill=(30, 30, 35))
    # Handles loop
    draw.arc([cx - 100, cy - 160, cx - 55, cy - 85], 180, 360, fill=(30, 30, 35), width=10)
    draw.arc([cx + 55, cy - 160, cx + 100, cy - 85], 180, 360, fill=(30, 30, 35), width=10)

def generate_placeholder(filename, name, description, color_rgb, bag_type):
    img = Image.new("RGB", (1000, 1000), "white")
    draw = ImageDraw.Draw(img)
    
    # 1. Soft radial shadow layer
    draw_shadow = ImageDraw.Draw(img, "RGBA")
    create_gradient_elipse(draw_shadow, (500, 740), 280, (140, 140, 140), (255, 255, 255))
    
    # 2. Draw bag shape
    if bag_type == "fanny":
        draw_fanny_pack(draw, (500, 500), color_rgb)
    elif bag_type == "crossbody":
        draw_quilted_crossbody(draw, (500, 500), color_rgb)
    elif bag_type == "adventure":
        draw_adventure_backpack(draw, (500, 500), color_rgb)
    elif bag_type == "drawstring":
        draw_drawstring_bag(draw, (500, 500), color_rgb)
    elif bag_type == "shoulder":
        draw_minimalist_shoulder(draw, (500, 500), color_rgb)
    elif bag_type == "duffle":
        draw_duffle(draw, (500, 500), color_rgb)
        
    # 3. Text label
    try:
        font_title = ImageFont.truetype("Georgia.ttf", 36)
        font_sub = ImageFont.truetype("Helvetica.ttf", 18)
        font_label = ImageFont.truetype("Helvetica-Bold.ttf", 14)
    except IOError:
        font_title = ImageFont.load_default()
        font_sub = ImageFont.load_default()
        font_label = ImageFont.load_default()
        
    draw.text((500, 810), name.upper(), fill=(30, 30, 30), anchor="mm", font=font_title)
    draw.text((500, 860), description, fill=(110, 110, 110), anchor="mm", font=font_sub)
    draw.text((500, 905), "GÜNLÜK ÇANTALAR KOLEKSİYONU", fill=(160, 140, 110), anchor="mm", font=font_label)
    
    # Outer frame
    draw.rectangle([25, 25, 975, 975], outline=(230, 225, 215), width=2)
    
    img.save(filename, "JPEG", quality=95)
    print(f"Generated {filename}")

if __name__ == "__main__":
    dest_dir = "/Users/ardaborekci/Desktop/Mio site proje/images/products/gunluk-cantalar"
    os.makedirs(dest_dir, exist_ok=True)
    
    products_to_gen = [
        {
            "id": 5,
            "name": "Nomad Deri Bel Çantası",
            "desc": "Tan soft vegan leather waist fanny pack",
            "color": (185, 135, 80),
            "type": "fanny"
        },
        {
            "id": 6,
            "name": "Crossbody Soft Günlük Çanta",
            "desc": "Cloud grey puffy quilted nylon crossbody bag",
            "color": (180, 185, 190),
            "type": "crossbody"
        },
        {
            "id": 7,
            "name": "Wanderer Kanvas Sırt Çantası",
            "desc": "Khaki canvas adventure/daily backpack",
            "color": (130, 120, 95),
            "type": "adventure"
        },
        {
            "id": 8,
            "name": "Everyday Büzgülü Omuz Çantası",
            "desc": "Burgundy drawstring casual shoulder bag",
            "color": (128, 30, 50),
            "type": "drawstring"
        },
        {
            "id": 9,
            "name": "Minimalist Omuz Çantası",
            "desc": "Cream white structured sleek shoulder bag",
            "color": (240, 235, 225),
            "type": "shoulder"
        },
        {
            "id": 10,
            "name": "ActiveLife Çok Amaçlı Çanta",
            "desc": "Navy blue waterproof nylon gym/daily duffle bag",
            "color": (25, 45, 85),
            "type": "duffle"
        }
    ]
    
    for prod in products_to_gen:
        path = os.path.join(dest_dir, f"bag-{prod['id']}.jpg")
        generate_placeholder(path, prod["name"], prod["desc"], prod["color"], prod["type"])
