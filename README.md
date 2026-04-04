# 📸 dasimaginare API

A lightweight and modern **NestJS API** for fetching high-quality images from the Pixabay API.

Built as part of the **Dasimaginare** project — a simple and fast image discovery experience powered by a clean backend and a modern frontend.

---

## 🚀 Features

- 🔍 Search images using keywords
- 📄 Pagination support
- 🧭 Orientation filtering (all, horizontal, vertical)
- ⚡ Fast and lightweight NestJS architecture
- 🔐 Environment-based configuration
- 🌐 CORS configurable for frontend integration

---

## 🧱 Tech Stack

- **Framework:** NestJS
- **HTTP Client:** Axios
- **Validation:** class-validator, class-transformer
- **Config:** @nestjs/config

---

## 📦 Installation

```bash
git clone https://github.com/jhonnierandrey/dasimaginare-api.git
cd dasimaginare-api
npm install
```

---

## ⚙️ Environment Variables

Create a `.env` file in the root of the project:

```env
PORT=4000
API_KEY=your_pixabay_api_key
PIXABAY_URL=https://pixabay.com/api/
CORS_ALLOWED_ORIGINS=["http://localhost:3000"]
```

### Variables Explained

| Variable               | Description                                |
| ---------------------- | ------------------------------------------ |
| `PORT`                 | Port where the API will run                |
| `API_KEY`              | Your Pixabay API key                       |
| `PIXABAY_URL`          | Base URL for Pixabay API                   |
| `CORS_ALLOWED_ORIGINS` | Allowed frontend origins (comma-separated) |

---

## ▶️ Running the App

```bash
# development
npm run start:dev

# production
npm run build
npm run start:prod
```

---

## 🔌 API Endpoints

### 📍 Search Images

```http
GET /api/images
```

#### Query Parameters

| Param         | Type   | Required | Description                   |
| ------------- | ------ | -------- | ----------------------------- |
| `search`      | string | ✅       | Search keyword                |
| `page`        | number | ❌       | Page number (default: 1)      |
| `orientation` | string | ❌       | all \| horizontal \| vertical |

#### Example

```bash
http://localhost:4000/api/images?search=mountains&page=1&orientation=all
```

---

## 📄 Response Example

```json
{
  "total": 500,
  "totalHits": 100,
  "hits": [
    {
      "id": 123,
      "pageURL": "https://pixabay.com/...",
      "type": "photo",
      "tags": "mountains, nature",
      "previewURL": "...",
      "webformatURL": "...",
      "largeImageURL": "..."
    }
  ]
}
```

---

## 🌐 CORS Configuration

CORS is enabled using the `CORS_ALLOWED_ORIGINS` variable.

You can define multiple origins separated by commas:

```env
CORS_ALLOWED_ORIGINS=["http://localhost:3000","https://your-frontend.com"]
```

---

## 🧪 Testing the API

Once running, open:

```bash
http://localhost:4000/api/images?search=city
```

---

## 🛠️ Project Structure

```bash
src/
├── api/
│   ├── api.controller.ts
│   ├── api.service.ts
├── config/
├── app.module.ts
├── main.ts
```

---

## ✨ Future Improvements

- 🔄 Caching layer (Redis or memory)
- ❤️ Favorites / bookmarks support
- 📊 Analytics (search trends)
- 🎯 Advanced filters (color, category, size)
- ♾️ Infinite scrolling optimization

---

## 👨‍💻 Author

Developed by **JAES Made It**  
🌐 https://www.jaesmadeit.com/

---

## 📄 License

This project is open-source and available under the MIT License.

---

## ⚠️ Disclaimer

This API acts as a proxy to the Pixabay API.  
All images and content belong to their respective owners and are subject to Pixabay's licensing terms.
