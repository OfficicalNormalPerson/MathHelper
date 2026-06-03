# How to Add a Game

1. Download the game you want from this Google Document:
   https://docs.google.com/document/d/1_FmH3BlSBQI7FGgAQL59-ZPe8eCxs35wel6JUyVaG8Q/edit?usp=sharing

2. Rename the downloaded HTML file to the name you want displayed on the website.

3. Move the HTML file into the `/games` folder.

4. Open `game_names.js` and add the game's name to the list.

   **Note:** This project uses JavaScript instead of JSON because JSON files are often blocked or unsupported on school-managed Chromebooks.

5. (Optional) Add a game icon:

   * Find a square image for the game.
   * Save it as a `.jpg` file.
   * Rename the image so it matches the game's name.
   * Place it in the `/thumbnails` folder.

   If your image is a `.png`, you can convert it here:
   https://www.freeconvert.com/png-to-jpg

# Troubleshooting

### The game does not appear on the website

* Make sure you added the game's name to `game_names.js`.
* Verify that the name in `game_names.js` exactly matches the HTML filename.

### The game appears but will not open

* Check that the HTML file exists in the `/games` folder.
* Verify that the filename and the name in `game_names.js` match exactly, including capitalization.

### The icon is not showing

* Make sure the icon is in `.jpg` format.
* Verify that the icon filename exactly matches the game's name.
* Make sure the icon is located in the `/thumbnails` folder.
* If needed, convert your image here:
  https://www.freeconvert.com/png-to-jpg
