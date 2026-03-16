package models

import "time"

type Project struct {
	ID          uint      `json:"id" gorm:"primaryKey"`
	Title       string    `json:"title" gorm:"size:255;not null"`
	Description string    `json:"description" gorm:"type:text"`
	TechStack   string    `json:"techStack" gorm:"type:text"`
	Category    string    `json:"category" gorm:"size:100"`
	GithubURL   string    `json:"githubUrl" gorm:"size:500"`
	LiveURL     string    `json:"liveUrl" gorm:"size:500"`
	ImageURL    string    `json:"imageUrl" gorm:"size:500"`
	Featured    bool      `json:"featured" gorm:"default:false"`
	Role        string    `json:"role" gorm:"size:255"`
	Period      string    `json:"period" gorm:"size:100"`
	SortOrder   int       `json:"sortOrder" gorm:"default:0"`
	CreatedAt   time.Time `json:"createdAt"`
	UpdatedAt   time.Time `json:"updatedAt"`
}
