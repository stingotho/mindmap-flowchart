# Application Icons

Place your application icons in this directory:

- `icon.ico` - Windows icon (256x256 recommended)
- `icon.icns` - macOS icon (multiple sizes, use iconutil or online converter)
- `icon.png` - Linux icon (512x512 recommended)

## Generating Icons

You can use online tools like:
- https://www.electron.build/icons
- https://convertio.co/png-ico/
- https://cloudconvert.com/png-to-icns

Or use command-line tools:
- Windows: Use an online converter or image editing software
- macOS: Use `iconutil` to convert a folder of PNGs to .icns
- Linux: Use ImageMagick or any image editor

For now, the app will work without icons, but Electron Builder will show warnings during build.

