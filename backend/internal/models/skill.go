package models

type SkillCategory struct {
	ID        uint    `json:"id" gorm:"primaryKey"`
	Name      string  `json:"name" gorm:"size:255;not null"`
	SortOrder int     `json:"sortOrder" gorm:"default:0"`
	Skills    []Skill `json:"skills" gorm:"foreignKey:CategoryID"`
}

type Skill struct {
	ID         uint   `json:"id" gorm:"primaryKey"`
	CategoryID uint   `json:"categoryId" gorm:"not null"`
	Name       string `json:"name" gorm:"size:255;not null"`
	Level      int    `json:"level" gorm:"default:0"`
	SortOrder  int    `json:"sortOrder" gorm:"default:0"`
}
