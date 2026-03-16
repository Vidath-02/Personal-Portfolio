package handlers

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"

	"github.com/Vidath-02/Personal-Portfolio/backend/internal/models"
)

type AdminProfileHandler struct {
	DB *gorm.DB
}

func NewAdminProfileHandler(db *gorm.DB) *AdminProfileHandler {
	return &AdminProfileHandler{DB: db}
}

func (h *AdminProfileHandler) GetProfile(c *gin.Context) {
	var profile models.Profile
	if err := h.DB.First(&profile).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Profile not found"})
		return
	}
	c.JSON(http.StatusOK, profile)
}

func (h *AdminProfileHandler) UpdateProfile(c *gin.Context) {
	var profile models.Profile
	if err := h.DB.First(&profile).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Profile not found"})
		return
	}

	var input models.Profile
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid request body"})
		return
	}

	h.DB.Model(&profile).Updates(map[string]interface{}{
		"name":         input.Name,
		"title":        input.Title,
		"location":     input.Location,
		"email":        input.Email,
		"phone":        input.Phone,
		"bio":          input.Bio,
		"resume_url":   input.ResumeURL,
		"github_url":   input.GithubURL,
		"linkedin_url": input.LinkedinURL,
		"avatar_url":   input.AvatarURL,
	})

	h.DB.First(&profile)
	c.JSON(http.StatusOK, profile)
}
