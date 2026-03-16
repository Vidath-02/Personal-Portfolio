package handlers

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"

	"github.com/Vidath-02/Personal-Portfolio/backend/internal/models"
)

type AdminProjectHandler struct {
	DB *gorm.DB
}

func NewAdminProjectHandler(db *gorm.DB) *AdminProjectHandler {
	return &AdminProjectHandler{DB: db}
}

func (h *AdminProjectHandler) ListProjects(c *gin.Context) {
	var projects []models.Project
	h.DB.Order("sort_order ASC").Find(&projects)
	c.JSON(http.StatusOK, projects)
}

func (h *AdminProjectHandler) CreateProject(c *gin.Context) {
	var project models.Project
	if err := c.ShouldBindJSON(&project); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid request body"})
		return
	}
	if err := h.DB.Create(&project).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create project"})
		return
	}
	c.JSON(http.StatusCreated, project)
}

func (h *AdminProjectHandler) UpdateProject(c *gin.Context) {
	id := c.Param("id")
	var project models.Project
	if err := h.DB.First(&project, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Project not found"})
		return
	}

	var input models.Project
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid request body"})
		return
	}

	h.DB.Model(&project).Updates(input)
	c.JSON(http.StatusOK, project)
}

func (h *AdminProjectHandler) DeleteProject(c *gin.Context) {
	id := c.Param("id")
	if err := h.DB.Delete(&models.Project{}, id).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to delete project"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"message": "Project deleted"})
}
