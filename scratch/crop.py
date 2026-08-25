import os
from PIL import Image

def crop_image():
    try:
        script_dir = os.path.dirname(os.path.abspath(__file__))
        image_path = os.path.join(script_dir, '..', 'public', 'images', 'aerospace-merged.png')
        print(f"Reading image from: {image_path}")
        
        img = Image.open(image_path)
        width, height = img.size
        print(f"Original Dimensions: {width}x{height}")
        
        cols = 4
        rows = 2
        
        cell_width = width // cols
        cell_height = height // rows
        print(f"Cell size: {cell_width}x{cell_height}")
        
        names = [
          'aerospace_turbine_panel.png',
          'aerospace_blade_architecture_panel.png',
          'aerospace_workflow_panel.png',
          'aerospace_thermal_simulation_panel.png',
          'aerospace_crystal_structure_panel.png',
          'aerospace_key_results_panel.png',
          'aerospace_lens_manufacturing_panel.png',
          'aerospace_applications_panel.png'
        ]
        
        output_dir = os.path.join(script_dir, '..', 'public', 'images')
        
        for r in range(rows):
            for c in range(cols):
                index = r * cols + c
                x1 = c * cell_width
                y1 = r * cell_height
                x2 = x1 + cell_width
                y2 = y1 + cell_height
                
                print(f"Cropping cell {index} ({names[index]}) at [{x1}, {y1}, {x2}, {y2}]")
                cropped = img.crop((x1, y1, x2, y2))
                output_path = os.path.join(output_dir, names[index])
                cropped.save(output_path)
                print(f"Saved: {names[index]}")
                
        print("Cropping complete!")
    except Exception as e:
        print(f"Error occurred: {e}")

if __name__ == '__main__':
    crop_image()
