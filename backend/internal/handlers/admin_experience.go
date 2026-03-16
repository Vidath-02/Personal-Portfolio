package handlers

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"

	"github.com/Vidath-02/Personal-Portfolio/backend/internal/models"
)

type AdminExperienceHandler struct {
	DB *gorm.DB
}

func NewAdminExperienceHandler(db *gorm.DB) *AdminExperienceHandler {
	return &AdminExperienceHandler{DB: db}
}

func (h *AdminExperienceHandler) ListExperience(c *gin.Context) {
	var experience []models.Experience
	h.DB.Order("sort_order ASC").Find(&experience)
	c.JSON(http.StatusOK, experience)
}

func (h *AdminExperienceHandler) CreateExperience(c *gin.Context) {
	var exp models.Experience
	if err := c.ShouldBindJSON(&exp); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid request body"})
		return
	}
	if err := h.DB.Create(&exp).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create experience"})
		return
	}
	c.JSON(http.StatusCreated, exp)
}

func (h *AdminExperienceHandler) UpdateExperience(c *gin.Context) {
	id := c.Param("id")
	var exp models.Experience
	if err := h.DB.First(&exp, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Experience not found"})
		return
	}

	var input models.Experience
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid request body"})
		return
	}

	h.DB.Model(&exp).Updates(input)
	c.JSON(http.StatusOK, exp)
}

func (h *AdminExperienceHandler) DeleteExperience(c *gin.Context) {
	id := c.Param("id")
	if err := h.DB.Delete(&models.Experience{}, id).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to delete experience"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"message": "Experience deleted"})
}

func (h *AdminExperienceHandler) ListEducation(c *gin.Context) {
	var education []models.Education
	h.DB.Order("sort_order ASC").Find(&education)
	c.JSON(http.StatusOK, education)
}

func (h *AdminExperienceHandler) CreateEducation(c *gin.Context) {
	var edu models.Education
	if err := c.ShouldBindJSON(&edu); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid request body"})
		return
	}
	if err := h.DB.Create(&edu).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create education"})
		return
	}
	c.JSON(http.StatusCreated, edu)
}

func (h *AdminExperienceHandler) UpdateEducation(c *gin.Context) {
	id := c.Param("id")
	var edu models.Education
	if err := h.DB.First(&edu, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Education not found"})
		return
	}

	var input models.Education
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid request body"})
		return
	}

	h.DB.Model(&edu).Updates(input)
	c.JSON(http.StatusOK, edu)
}

func (h *AdminExperienceHandler) DeleteEducation(c *gin.Context) {
	id := c.Param("id")
	if err := h.DB.Delete(&models.Education{}, id).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to delete education"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"message": "Education deleted"})
}
