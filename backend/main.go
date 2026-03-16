package main

import (
	"log"
	"os"

	"github.com/gin-gonic/gin"

	"github.com/Vidath-02/Personal-Portfolio/backend/internal/config"
	"github.com/Vidath-02/Personal-Portfolio/backend/internal/database"
	"github.com/Vidath-02/Personal-Portfolio/backend/internal/routes"
)

func main() {
	cfg := config.Load()

	// Ensure directories exist
	dirs := []string{"uploads/resume", "uploads/images", "data"}
	for _, dir := range dirs {
		if err := os.MkdirAll(dir, 0755); err != nil {
			log.Fatalf("Failed to create directory %s: %v", dir, err)
		}
	}

	// Connect to database
	db := database.Connect(cfg.DBPath)

	// Seed database
	database.Seed(db, cfg.AdminPassword)

	// Setup Gin
	r := gin.Default()
	routes.Setup(r, db, cfg.JWTSecret)

	// Start server
	log.Printf("Server starting on port %s", cfg.Port)
	if err := r.Run(":" + cfg.Port); err != nil {
		log.Fatalf("Failed to start server: %v", err)
	}
}
