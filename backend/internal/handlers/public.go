package handlers

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"

	"github.com/Vidath-02/Personal-Portfolio/backend/internal/models"
)

type PublicHandler struct {
	DB *gorm.DB
}

func NewPublicHandler(db *gorm.DB) *PublicHandler {
	return &PublicHandler{DB: db}
}

func (h *PublicHandler) GetProfile(c *gin.Context) {
	var profile models.Profile
	if err := h.DB.First(&profile).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Profile not found"})
		return
	}
	c.JSON(http.StatusOK, profile)
}

func (h *PublicHandler) GetProjects(c *gin.Context) {
	var projects []models.Project
	h.DB.Order("sort_order ASC").Find(&projects)
	c.JSON(http.StatusOK, projects)
}

func (h *PublicHandler) GetExperience(c *gin.Context) {
	var experience []models.Experience
	var education []models.Education
	h.DB.Order("sort_order ASC").Find(&experience)
	h.DB.Order("sort_order ASC").Find(&education)
	c.JSON(http.StatusOK, gin.H{
		"experience": experience,
		"education":  education,
	})
}

func (h *PublicHandler) GetSkills(c *gin.Context) {
	var categories []models.SkillCategory
	h.DB.Preload("Skills", func(db *gorm.DB) *gorm.DB {
		return db.Order("sort_order ASC")
	}).Order("sort_order ASC").Find(&categories)
	c.JSON(http.StatusOK, categories)
}

func (h *PublicHandler) GetTestimonials(c *gin.Context) {
	var testimonials []models.Testimonial
	h.DB.Order("sort_order ASC").Find(&testimonials)
	c.JSON(http.StatusOK, testimonials)
}

func (h *PublicHandler) GetPublishedPosts(c *gin.Context) {
	var posts []models.BlogPost
	h.DB.Where("published = ?", true).Order("published_at DESC").Find(&posts)
	c.JSON(http.StatusOK, posts)
}

func (h *PublicHandler) GetPostBySlug(c *gin.Context) {
	slug := c.Param("slug")
	var post models.BlogPost
	if err := h.DB.Where("slug = ? AND published = ?", slug, true).First(&post).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Post not found"})
		return
	}
	c.JSON(http.StatusOK, post)
}

func (h *PublicHandler) CreateContact(c *gin.Context) {
	var msg models.ContactMessage
	if err := c.ShouldBindJSON(&msg); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid request body"})
		return
	}

	if msg.Name == "" || msg.Email == "" || msg.Message == "" {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Name, email, and message are required"})
		return
	}

	if err := h.DB.Create(&msg).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to save message"})
		return
	}

	c.JSON(http.StatusCreated, gin.H{"message": "Message sent successfully", "id": msg.ID})
}
