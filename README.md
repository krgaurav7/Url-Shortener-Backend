# URL Shortener Backend

A simple Node.js/Express backend for shortening URLs and tracking redirects.

## Features

- REST API built with **Node.js**, **Express.js**, and **MongoDB Atlas** for URL shortening and redirect tracking.
- Full **CRUD operations** for short links with click tracking and stats retrieval.
- Used **Mongoose** for schema modeling with validation, **dotenv** for environment config, and tested endpoints with **Postman**.

## Routes

- `POST /shorten` - Create a new short URL from a long URL.
- `GET /:code` - Redirect to the original URL and increment click count.
- `GET /api/:code/stats` - Get stats for a short URL, including original URL, clicks, and creation date.
- `DELETE /api/:code` - Delete a short URL by its code.
