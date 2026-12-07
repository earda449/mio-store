import urllib.request
import os

images = {
    "bag-5.jpg": "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&h=800&q=80",
    "bag-6.jpg": "https://images.unsplash.com/photo-1600857062241-98e5dba7f214?auto=format&fit=crop&w=800&h=800&q=80",
    "bag-7.jpg": "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=800&h=800&q=80",
    "bag-8.jpg": "https://images.unsplash.com/photo-1583623025817-d180a2221d0a?auto=format&fit=crop&w=800&h=800&q=80",
    "bag-9.jpg": "https://images.unsplash.com/photo-1508746829417-e6f548d8d6ed?auto=format&fit=crop&w=800&h=800&q=80",
    "bag-10.jpg": "https://images.unsplash.com/photo-1614179924047-e1ab49a0a0cf?auto=format&fit=crop&w=800&h=800&q=80"
}

dest_dir = "/Users/ardaborekci/Desktop/Mio site proje/images/products/trend-cantalar"
os.makedirs(dest_dir, exist_ok=True)

headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/58.0.3029.110 Safari/537.3'
}

for name, url in images.items():
    dest_path = os.path.join(dest_dir, name)
    print(f"Downloading {name}...")
    try:
        req = urllib.request.Request(url, headers=headers)
        with urllib.request.urlopen(req) as response:
            with open(dest_path, 'wb') as out_file:
                out_file.write(response.read())
        print(f"Successfully downloaded {name} to {dest_path}")
    except Exception as e:
        print(f"Error downloading {name}: {e}")
