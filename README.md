# RoomCraft AI

## Reimagine Your Space with AI

RoomCraft AI is an innovative web application that allows users to effortlessly redesign and visualize their rooms with the power of artificial intelligence. Simply upload an image of your room, select a mood preset (or add a custom item), and let AI transform your space into a stunning, photorealistic new design.

## Features

*   **AI-Powered Room Redesign:** Transform any room image into a new design based on your chosen aesthetic.
*   **Mood Presets:** Choose from a variety of pre-defined moods like "Cozy," "Minimalist," "Bohemian," or "Gamer Den" to instantly apply a style.
*   **Custom Item Integration:** Add specific items to your room (e.g., "a large plant," "a modern desk") for a personalized touch.
*   **Before & After View:** Easily toggle between the original and generated room designs to see the transformation.
*   **Image Upload & Sample Images:** Upload your own room photos or select from pre-provided sample images to get started quickly.
*   **Responsive UI:** A clean and intuitive user interface built with React and Tailwind CSS, adapting to different screen sizes.
*   **Dark Mode:** Toggle between light and dark themes for a comfortable viewing experience.

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

You will need the following installed on your system:

*   Node.js (LTS version recommended)
*   npm or Yarn

### API Key

This project utilizes the Google Gemini API for image generation. You will need to obtain an API key from Google AI Studio.

1.  Go to [Google AI Studio](https://aistudio.google.com/).
2.  Create or log in to your Google account.
3.  Obtain your API key.

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/snaehath/roomcraft-ai.git
    cd roomcraft-ai
    ```
    *(Note: Update `YourUsername` with your actual GitHub username or the repository's path.)*

2.  **Install dependencies:**
    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Configure environment variables:**
    Create a `.env` file in the root of the project and add your Gemini API key:
    ```
    GEMINI_API_KEY=YOUR_GEMINI_API_KEY
    ```
    Replace `YOUR_GEMINI_API_KEY` with the actual API key you obtained.

4.  **Run the development server:**
    ```bash
    npm run dev
    # or
    yarn dev
    ```

    The application will typically be accessible locally.

## Usage

1.  **Upload an Image:**
    *   Click on the "Snap or Drop a Photo" area to upload an image file (PNG, JPG, or WEBP) of your room.
    *   Alternatively, select one of the provided sample images to quickly experiment with the app.

2.  **Select a Mood:**
    *   In the control panel on the left, choose a "Mood Preset" from the dropdown list (e.g., "Cozy", "Minimalist", "Gamer Den"). This will define the overall style of the redesign.

3.  **Add Custom Items (Optional):**
    *   If you want to add a specific item to the room, type it into the "Add a custom item (optional)" text box (e.g., "a large plant," "a modern desk").

4.  **Generate Design:**
    *   Click the "Generate Design" button. The application will process your request using AI, which may take a few moments. A loading spinner will indicate progress.

5.  **View Results:**
    *   Once generated, the redesigned image will appear. You can use the "Show Original" / "Show Generated" toggle button at the bottom of the image viewer to compare the before and after.

6.  **Reset:**
    *   Click the "Reset" button to clear the current image and settings, allowing you to start a new design process.

## Technology Stack

*   **Frontend Framework:** React
*   **Styling:** Tailwind CSS
*   **Build Tool:** Vite
*   **AI Integration:** Google Gemini API (`@google/genai`)
*   **Language:** TypeScript