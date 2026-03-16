package config

import "os"

type Config struct {
	Port          string
	JWTSecret     string
	AdminPassword string
	DBPath        string
}

func Load() *Config {
	return &Config{
		Port:          getEnv("PORT", "8080"),
		JWTSecret:     getEnv("JWT_SECRET", "supersecretkey"),
		AdminPassword: getEnv("ADMIN_PASSWORD", "changeme"),
		DBPath:        getEnv("DB_PATH", "./data/portfolio.db"),
	}
}

func getEnv(key, fallback string) string {
	if value, ok := os.LookupEnv(key); ok {
		return value
	}
	return fallback
}
