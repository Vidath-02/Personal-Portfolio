package models

import "time"

type Experience struct {
	ID          uint      `json:"id" gorm:"primaryKey"`
	Company     string    `json:"company" gorm:"size:255;not null"`
	Role        string    `json:"role" gorm:"size:255"`
	Period      string    `json:"period" gorm:"size:100"`
	Description string    `json:"description" gorm:"type:text"`
	Highlights  string    `json:"highlights" gorm:"type:text"`
	SortOrder   int       `json:"sortOrder" gorm:"default:0"`
	CreatedAt   time.Time `json:"createdAt"`
	UpdatedAt   time.Time `json:"updatedAt"`
}

type Education struct {
	ID          uint   `json:"id" gorm:"primaryKey"`
	Institution string `json:"institution" gorm:"size:255;not null"`
	Degree      string `json:"degree" gorm:"size:255"`
	Period      string `json:"period" gorm:"size:100"`
	SortOrder   int    `json:"sortOrder" gorm:"default:0"`
}
