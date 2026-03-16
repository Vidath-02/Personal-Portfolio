package handlers

import (
	"fmt"
	"net/http"
	"path/filepath"
	"time"

	"github.com/gin-gonic/gin"
)

type UploadHandler struct{}

func NewUploadHandler() *UploadHandler {
	return &UploadHandler{}
}

func (h *UploadHandler) UploadFile(c *gin.Context) {
	file, err := c.FormFile("file")
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "No file provided"})
		return
	}

	ext := filepath.Ext(file.Filename)
	filename := fmt.Sprintf("%d%s", time.Now().UnixNano(), ext)

	category := c.DefaultPostForm("category", "images")
	if category != "images" && category != "resume" {
		category = "images"
	}

	savePath := filepath.Join("uploads", category, filename)
	if err := c.SaveUploadedFile(file, savePath); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to save file"})
		return
	}

	urlPath := fmt.Sprintf("/api/uploads/%s/%s", category, filename)
	c.JSON(http.StatusOK, gin.H{
		"url":      urlPath,
		"filename": filename,
	})
}
