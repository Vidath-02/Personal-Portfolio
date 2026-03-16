package database

import (
	"encoding/json"
	"log"
	"os"

	"github.com/Vidath-02/Personal-Portfolio/backend/internal/models"
	"golang.org/x/crypto/bcrypt"
	"gorm.io/gorm"
)

type SeedData struct {
	Profile      models.Profile       `json:"profile"`
	Experience   []models.Experience  `json:"experience"`
	Education    []models.Education   `json:"education"`
	Projects     []models.Project     `json:"projects"`
	Skills       []SeedSkillCategory  `json:"skills"`
	Testimonials []models.Testimonial `json:"testimonials"`
}

type SeedSkillCategory struct {
	Name      string       `json:"name"`
	SortOrder int          `json:"sortOrder"`
	Skills    []SeedSkill  `json:"skills"`
}

type SeedSkill struct {
	Name      string `json:"name"`
	Level     int    `json:"level"`
	SortOrder int    `json:"sortOrder"`
}

func Seed(db *gorm.DB, adminPassword string) {
	var count int64
	db.Model(&models.Profile{}).Count(&count)
	if count > 0 {
		log.Println("Database already seeded, skipping...")
		return
	}

	log.Println("Seeding database...")

	data, err := os.ReadFile("./data/seed.json")
	if err != nil {
		log.Printf("Warning: Could not read seed.json: %v", err)
		return
	}

	var seed SeedData
	if err := json.Unmarshal(data, &seed); err != nil {
		log.Printf("Warning: Could not parse seed.json: %v", err)
		return
	}

	// Seed profile
	db.Create(&seed.Profile)

	// Seed experience
	for i := range seed.Experience {
		db.Create(&seed.Experience[i])
	}

	// Seed education
	for i := range seed.Education {
		db.Create(&seed.Education[i])
	}

	// Seed projects
	for i := range seed.Projects {
		db.Create(&seed.Projects[i])
	}

	// Seed skills
	for _, cat := range seed.Skills {
		category := models.SkillCategory{
			Name:      cat.Name,
			SortOrder: cat.SortOrder,
		}
		db.Create(&category)

		for _, s := range cat.Skills {
			skill := models.Skill{
				CategoryID: category.ID,
				Name:       s.Name,
				Level:      s.Level,
				SortOrder:  s.SortOrder,
			}
			db.Create(&skill)
		}
	}

	// Seed testimonials
	for i := range seed.Testimonials {
		db.Create(&seed.Testimonials[i])
	}

	// Create admin user
	hash, err := bcrypt.GenerateFromPassword([]byte(adminPassword), bcrypt.DefaultCost)
	if err != nil {
		log.Printf("Warning: Could not hash admin password: %v", err)
		return
	}

	admin := models.Admin{
		Username:     "admin",
		PasswordHash: string(hash),
	}
	db.Create(&admin)

	log.Println("Database seeded successfully!")
}
