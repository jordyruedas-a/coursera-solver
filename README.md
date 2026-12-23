###  ⚠️ Disclaimer: For Educational Purposes Only

This extension was created strictly for **educational and learning purposes** to explore browser extension development, DOM manipulation, and API interception.

- **No Liability:** The creator of this extension is not responsible for any consequences that may arise from using this tool.

- **Academic Integrity:** Coursera has strict policies regarding academic integrity. Using this tool to automatically complete courses or solve quizzes may violate Coursera's Terms of Service and Honor Code.

By using this open-source software, you agree that you are taking full responsibility for your own actions.

---

# Coursera Auto Solver 🎓

*Speedrun your courses smoothly*

**A lightweight Firefox Extension to automate and help you navigate your Coursera courses with ease.**


<!-- demo -->
## Así se ve

<p align="center"><img src="docs/media/01-popup.png" alt="Menú de la extensión Auto Solver" width="320"></p>

El menú reúne las tres funciones: guardar tu clave de Gemini (opcional), **Solve Current Quiz** / **Copy Questions Only** y **Complete Materials**.
<!-- /demo -->

## ✨ Features

- **⚡ Media Auto-Completer:** Instantly mark all videos, readings, and supplements as complete in the background. No API key or setup required!

- **📋 Question Extractor:** Neatly extracts all quiz and assignment questions from the page into a clean format so you can easily copy them. No API key needed!

- **🤖 Smart Quiz Solver:** Automatically solves multiple choice and text-input quizzes silently and instantly using a Google Gemini AI key.

## 🚀 How to Use

### 1. Install the Extension

#### Option A: Temporary Installation (Development)
1. Clone or download this repository to your local machine.
2. Open Firefox and navigate to `about:debugging#/runtime/this-firefox`.
3. Click **Load Temporary Add-on...** 
4. Select the `manifest.json` file from this extension's folder.

#### Option B: Install from XPI Package
1. Download the `coursera-assignment-solver-master.xpi` file.
2. Open Firefox and drag the `.xpi` file into the browser window, or go to `about:addons` and click the settings icon to select "Install Add-on From File...".

### 2. Configure and Run

1. Navigate to any Coursera course page inside the `/learn/` path.

2. Click the **Coursera Auto Solver** icon in your Firefox toolbar.

3. **Auto-Complete Videos:** Click **Complete All Videos/Lectures** to automatically mark all videos as complete in the background.

4. **Extract Questions:** Click **Copy Questions Only** to extract all quiz questions into a clean format that you can copy and review.

5. **Solve Quizzes with AI:**
   - Get a free Google Gemini API key from [Google AI Studio](https://ai.google.dev/aistudio)
   - Paste the API key into the **API Setup** field in the extension popup
   - Click **Save**
   - Click **Solve Current Quiz** to automatically solve the quiz

---

## 📝 Requirements

- Firefox 109.0 or later
- Internet connection (for AI-powered quiz solving)
- Google Gemini API key (optional, only needed for quiz solving)

## 🔧 Development

### Project Structure
```
coursera-assignment-solver-master/
├── manifest.json           # Firefox extension configuration
├── background.js           # Background script (API communication)
├── content.js              # Content script (page interaction)
├── intercept.js            # Network interceptor (token capture)
├── popup.html              # Extension popup UI
├── popup.js                # Popup interaction logic
├── icons/                  # Extension icons
│   ├── icon16.svg
│   ├── icon32.svg
│   ├── icon48.svg
│   └── icon128.svg
└── assets/                 # Additional assets
```

### Key Files Explained

- **manifest.json:** Defines the extension's permissions, scripts, and metadata for Firefox.
- **background.js:** Handles background tasks and communicates with the Gemini AI API.
- **content.js:** Runs on Coursera pages to scrape questions and apply answers to the DOM.
- **intercept.js:** Injects a page context script to intercept network requests and capture auth tokens.
- **popup.js & popup.html:** The user interface for controlling the extension.

## 🛠️ API Integration

The extension uses the **Google Gemini API** for intelligent quiz solving. It:
1. Extracts all questions from the current quiz
2. Sends them to Gemini with a detailed prompt
3. Parses the JSON response
4. Automatically fills in the answers on the page

---

## 📂 Updates and Support

For updates, issues, and contributions, visit the official repository:

**[GitHub Repository](https://github.com/jordyruedas-a/coursera-solver)**

---

Creado por [JR](https://github.com/jordyruedas-a)

<!-- instalador -->
## Instalación en una PC nueva (sin Claude ni nada previo)

1. Descarga el repositorio (`Code` → `Download ZIP`, descomprime) o clónalo con `git clone`.
2. Haz doble clic en **`Instalar.bat`**.
3. Espera a que termine: prepara el entorno (Python/Node y librerías si hacen falta) y deja el proyecto listo para usarse.

Si algo falla, el instalador copia solo un **diagnóstico** al portapapeles (versión, sistema y registro de la instalación, sin datos personales). Pégalo en el chat para que te ayuden. El registro completo queda en `instalacion.log`.

Requisitos: Windows 10/11 con internet. Todo lo demás lo instala el propio `Instalar.bat` (usa `winget`).

<!-- readme-completo -->

## Cómo funciona (diagrama)

```mermaid
flowchart LR
  A[Pagina Coursera] --> B[content script]
  B --> C[Modelo de IA con tu API key]
  C --> D[Respuesta sugerida]
```

## Estructura del repositorio

```text
├── coursera-assignment-solver-master/
│   ├── assets/
│   ├── icons/
│   ├── .gitignore
│   ├── background.js
│   ├── content.js
│   ├── intercept.js
│   ├── manifest.json
│   ├── popup.html
│   ├── popup.js
│   ├── README.md
│   └── skills-lock.json
├── .gitignore
├── coursera-assignment-solver-master.xpi
├── Instalar.bat
├── LICENSE
└── README.md
```

## Pruebas

Prueba manual en un curso propio.

## Solución de problemas

- Si `Instalar.bat` falla, pega en el chat el diagnóstico que quedó en el portapapeles (o abre `instalacion.log`).
- Vuelve a ejecutar `Instalar.bat`: es seguro repetirlo, no duplica nada.
- Necesitas tu propia API key configurada en la extensión.

## Diagnóstico

El instalador guarda un registro en `instalacion.log` (versión de Windows, pasos y errores) y, si algo falla, lo copia al portapapeles listo para pegar. No incluye contraseñas ni datos personales.

## Licencia

MIT, ver [`LICENSE`](LICENSE).
