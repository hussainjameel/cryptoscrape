FROM php:8.3-cli

# Install the system library required by PHP cURL
RUN apt-get update \
    && apt-get install -y libcurl4-openssl-dev \
    && docker-php-ext-install curl \
    && rm -rf /var/lib/apt/lists/*

# Set the working directory inside the container
WORKDIR /app

# Copy backend files into the container
COPY . .

# Render provides the port through the PORT environment variable
EXPOSE 10000

# Start PHP's built-in web server
CMD ["sh", "-c", "php -S 0.0.0.0:${PORT:-10000} -t /app"]