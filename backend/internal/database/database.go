package database

import (
	"log"

	"github.com/Vidath-02/Personal-Portfolio/backend/internal/models"
	"github.com/glebarez/sqlite"
	"gorm.io/gorm"
)

func Connect(dbPath string) *gorm.DB {
	db, err := gorm.Open(sqlite.Open(dbPath), &gorm.Config{})
	if err != nil {
		log.Fatalf("Failed to connect to database: %v", err)
	}

	err = db.AutoMigrate(
		&models.Profile{},
		&models.Project{},
		&models.Experience{},
		&models.Education{},
		&models.SkillCategory{},
		&models.Skill{},
		&models.Testimonial{},
		&models.BlogPost{},
		&models.ContactMessage{},
		&models.Admin{},
	)
	if err != nil {
		log.Fatalf("Failed to migrate database: %v", err)
	}

	return db
}
