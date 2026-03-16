package handlers

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"

	"github.com/Vidath-02/Personal-Portfolio/backend/internal/models"
)

type AdminTestimonialHandler struct {
	DB *gorm.DB
}

func NewAdminTestimonialHandler(db *gorm.DB) *AdminTestimonialHandler {
	return &AdminTestimonialHandler{DB: db}
}

func (h *AdminTestimonialHandler) ListTestimonials(c *gin.Context) {
	var testimonials []models.Testimonial
	h.DB.Order("sort_order ASC").Find(&testimonials)
	c.JSON(http.StatusOK, testimonials)
}

func (h *AdminTestimonialHandler) CreateTestimonial(c *gin.Context) {
	var t models.Testimonial
	if err := c.ShouldBindJSON(&t); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid request body"})
		return
	}
	if err := h.DB.Create(&t).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create testimonial"})
		return
	}
	c.JSON(http.StatusCreated, t)
}

func (h *AdminTestimonialHandler) UpdateTestimonial(c *gin.Context) {
	id := c.Param("id")
	var t models.Testimonial
	if err := h.DB.First(&t, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Testimonial not found"})
		return
	}

	var input models.Testimonial
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid request body"})
		return
	}

	h.DB.Model(&t).Updates(input)
	c.JSON(http.StatusOK, t)
}

func (h *AdminTestimonialHandler) DeleteTestimonial(c *gin.Context) {
	id := c.Param("id")
	if err := h.DB.Delete(&models.Testimonial{}, id).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to delete testimonial"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"message": "Testimonial deleted"})
}
