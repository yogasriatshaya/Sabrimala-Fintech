import os
import shutil

brain_dir = r"C:\Users\DELL\.gemini\antigravity-ide\brain\de54ae87-7fb5-4eae-94e0-bff1a6dd74ba"
dest_dir = r"d:\sabrimala\frontend\public\images"

if not os.path.exists(dest_dir):
    os.makedirs(dest_dir)

files = [f for f in os.listdir(brain_dir) if f.startswith("media__")]

for f in files:
    src_path = os.path.join(brain_dir, f)
    dest_path = os.path.join(dest_dir, f)
    try:
        shutil.copy(src_path, dest_path)
        print(f"Copied {f} to {dest_path}")
    except Exception as e:
        print(f"Failed to copy {f}: {e}")
