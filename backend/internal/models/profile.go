package models

type Profile struct {
	ID          uint   `json:"id" gorm:"primaryKey"`
	Name        string `json:"name" gorm:"size:255"`
	Title       string `json:"title" gorm:"size:255"`
	Location    string `json:"location" gorm:"size:255"`
	Email       string `json:"email" gorm:"size:255"`
	Phone       string `json:"phone" gorm:"size:50"`
	Bio         string `json:"bio" gorm:"type:text"`
	ResumeURL   string `json:"resumeUrl" gorm:"size:500"`
	GithubURL   string `json:"githubUrl" gorm:"size:500"`
	LinkedinURL string `json:"linkedinUrl" gorm:"size:500"`
	AvatarURL   string `json:"avatarUrl" gorm:"size:500"`
}
