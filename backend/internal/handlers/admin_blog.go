package handlers

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"

	"github.com/Vidath-02/Personal-Portfolio/backend/internal/models"
)

type AdminBlogHandler struct {
	DB *gorm.DB
}

func NewAdminBlogHandler(db *gorm.DB) *AdminBlogHandler {
	return &AdminBlogHandler{DB: db}
}

func (h *AdminBlogHandler) ListPosts(c *gin.Context) {
	var posts []models.BlogPost
	h.DB.Order("created_at DESC").Find(&posts)
	c.JSON(http.StatusOK, posts)
}

func (h *AdminBlogHandler) CreatePost(c *gin.Context) {
	var post models.BlogPost
	if err := c.ShouldBindJSON(&post); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid request body"})
		return
	}

	if post.Slug == "" {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Slug is required"})
		return
	}

	if err := h.DB.Create(&post).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create post. Slug may already exist."})
		return
	}
	c.JSON(http.StatusCreated, post)
}

func (h *AdminBlogHandler) UpdatePost(c *gin.Context) {
	id := c.Param("id")
	var post models.BlogPost
	if err := h.DB.First(&post, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Post not found"})
		return
	}

	var input models.BlogPost
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid request body"})
		return
	}

	updates := map[string]interface{}{
		"title":        input.Title,
		"slug":         input.Slug,
		"excerpt":      input.Excerpt,
		"content":      input.Content,
		"cover_image":  input.CoverImage,
		"tags":         input.Tags,
		"published":    input.Published,
		"published_at": input.PublishedAt,
	}

	if err := h.DB.Model(&post).Updates(updates).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to update post"})
		return
	}

	h.DB.First(&post, id)
	c.JSON(http.StatusOK, post)
}

func (h *AdminBlogHandler) DeletePost(c *gin.Context) {
	id := c.Param("id")
	if err := h.DB.Delete(&models.BlogPost{}, id).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to delete post"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"message": "Post deleted"})
}
