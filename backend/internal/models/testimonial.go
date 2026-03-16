package models

import "time"

type Testimonial struct {
	ID        uint      `json:"id" gorm:"primaryKey"`
	Name      string    `json:"name" gorm:"size:255;not null"`
	Role      string    `json:"role" gorm:"size:255"`
	Company   string    `json:"company" gorm:"size:255"`
	Content   string    `json:"content" gorm:"type:text"`
	AvatarURL string    `json:"avatarUrl" gorm:"size:500"`
	SortOrder int       `json:"sortOrder" gorm:"default:0"`
	CreatedAt time.Time `json:"createdAt"`
}
