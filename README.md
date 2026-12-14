This mini project is developed to manage the site banners displayed on our website. We can add banner content from the frontend, and the data will be stored in Redis for temporary in-memory storage.

We are using Redis to cache the banner data for a specific period, so it can be accessed quickly without repeatedly fetching it from the database. This helps improve website performance and reduces unnecessary database calls.
