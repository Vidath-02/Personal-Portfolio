package handlers

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"

	"github.com/Vidath-02/Personal-Portfolio/backend/internal/models"
)

type AdminSkillHandler struct {
	DB *gorm.DB
}

func NewAdminSkillHandler(db *gorm.DB) *AdminSkillHandler {
	return &AdminSkillHandler{DB: db}
}

func (h *AdminSkillHandler) ListCategories(c *gin.Context) {
	var categories []models.SkillCategory
	h.DB.Preload("Skills", func(db *gorm.DB) *gorm.DB {
		return db.Order("sort_order ASC")
	}).Order("sort_order ASC").Find(&categories)
	c.JSON(http.StatusOK, categories)
}

func (h *AdminSkillHandler) CreateCategory(c *gin.Context) {
	var cat models.SkillCategory
	if err := c.ShouldBindJSON(&cat); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid request body"})
		return
	}
	if err := h.DB.Create(&cat).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create category"})
		return
	}
	c.JSON(http.StatusCreated, cat)
}

func (h *AdminSkillHandler) UpdateCategory(c *gin.Context) {
	id := c.Param("id")
	var cat models.SkillCategory
	if err := h.DB.First(&cat, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Category not found"})
		return
	}

	var input models.SkillCategory
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid request body"})
		return
	}

	h.DB.Model(&cat).Updates(map[string]interface{}{
		"name":       input.Name,
		"sort_order": input.SortOrder,
	})
	c.JSON(http.StatusOK, cat)
}

func (h *AdminSkillHandler) DeleteCategory(c *gin.Context) {
	id := c.Param("id")
	h.DB.Where("category_id = ?", id).Delete(&models.Skill{})
	if err := h.DB.Delete(&models.SkillCategory{}, id).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to delete category"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"message": "Category deleted"})
}

func (h *AdminSkillHandler) CreateSkill(c *gin.Context) {
	var skill models.Skill
	if err := c.ShouldBindJSON(&skill); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid request body"})
		return
	}
	if err := h.DB.Create(&skill).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create skill"})
		return
	}
	c.JSON(http.StatusCreated, skill)
}

func (h *AdminSkillHandler) UpdateSkill(c *gin.Context) {
	id := c.Param("id")
	var skill models.Skill
	if err := h.DB.First(&skill, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Skill not found"})
		return
	}

	var input models.Skill
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid request body"})
		return
	}

	h.DB.Model(&skill).Updates(map[string]interface{}{
		"name":        input.Name,
		"level":       input.Level,
		"category_id": input.CategoryID,
		"sort_order":  input.SortOrder,
	})
	c.JSON(http.StatusOK, skill)
}

func (h *AdminSkillHandler) DeleteSkill(c *gin.Context) {
	id := c.Param("id")
	if err := h.DB.Delete(&models.Skill{}, id).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to delete skill"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"message": "Skill deleted"})
}
