package handlers

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"

	"github.com/Vidath-02/Personal-Portfolio/backend/internal/models"
)

type AdminContactHandler struct {
	DB *gorm.DB
}

func NewAdminContactHandler(db *gorm.DB) *AdminContactHandler {
	return &AdminContactHandler{DB: db}
}

func (h *AdminContactHandler) ListMessages(c *gin.Context) {
	var messages []models.ContactMessage
	h.DB.Order("created_at DESC").Find(&messages)
	c.JSON(http.StatusOK, messages)
}

func (h *AdminContactHandler) MarkRead(c *gin.Context) {
	id := c.Param("id")
	var msg models.ContactMessage
	if err := h.DB.First(&msg, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Message not found"})
		return
	}

	h.DB.Model(&msg).Update("read", true)
	c.JSON(http.StatusOK, gin.H{"message": "Message marked as read"})
}

func (h *AdminContactHandler) DeleteMessage(c *gin.Context) {
	id := c.Param("id")
	if err := h.DB.Delete(&models.ContactMessage{}, id).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to delete message"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"message": "Message deleted"})
}
