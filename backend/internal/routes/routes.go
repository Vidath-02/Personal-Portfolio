package routes

import (
	"github.com/gin-gonic/gin"
	"gorm.io/gorm"

	"github.com/Vidath-02/Personal-Portfolio/backend/internal/handlers"
	"github.com/Vidath-02/Personal-Portfolio/backend/internal/middleware"
)

func Setup(r *gin.Engine, db *gorm.DB, jwtSecret string) {
	r.Use(middleware.CORS())

	// Initialize handlers
	publicH := handlers.NewPublicHandler(db)
	authH := handlers.NewAuthHandler(db, jwtSecret)
	projectH := handlers.NewAdminProjectHandler(db)
	experienceH := handlers.NewAdminExperienceHandler(db)
	skillH := handlers.NewAdminSkillHandler(db)
	testimonialH := handlers.NewAdminTestimonialHandler(db)
	blogH := handlers.NewAdminBlogHandler(db)
	contactH := handlers.NewAdminContactHandler(db)
	profileH := handlers.NewAdminProfileHandler(db)
	uploadH := handlers.NewUploadHandler()

	// Public routes
	api := r.Group("/api")
	{
		api.GET("/profile", publicH.GetProfile)
		api.GET("/projects", publicH.GetProjects)
		api.GET("/experience", publicH.GetExperience)
		api.GET("/skills", publicH.GetSkills)
		api.GET("/testimonials", publicH.GetTestimonials)
		api.GET("/blog", publicH.GetPublishedPosts)
		api.GET("/blog/:slug", publicH.GetPostBySlug)
		api.POST("/contact", publicH.CreateContact)
	}

	// Static files for uploads
	r.Static("/api/uploads", "./uploads")

	// Admin routes
	admin := r.Group("/api/admin")
	{
		// Auth (no middleware)
		admin.POST("/login", authH.Login)

		// Protected routes
		protected := admin.Group("")
		protected.Use(middleware.JWTAuth(jwtSecret))
		{
			// Auth
			protected.GET("/me", authH.GetMe)

			// Profile
			protected.GET("/profile", profileH.GetProfile)
			protected.PUT("/profile", profileH.UpdateProfile)

			// Projects
			protected.GET("/projects", projectH.ListProjects)
			protected.POST("/projects", projectH.CreateProject)
			protected.PUT("/projects/:id", projectH.UpdateProject)
			protected.DELETE("/projects/:id", projectH.DeleteProject)

			// Experience
			protected.GET("/experience", experienceH.ListExperience)
			protected.POST("/experience", experienceH.CreateExperience)
			protected.PUT("/experience/:id", experienceH.UpdateExperience)
			protected.DELETE("/experience/:id", experienceH.DeleteExperience)

			// Education
			protected.GET("/education", experienceH.ListEducation)
			protected.POST("/education", experienceH.CreateEducation)
			protected.PUT("/education/:id", experienceH.UpdateEducation)
			protected.DELETE("/education/:id", experienceH.DeleteEducation)

			// Skills
			protected.GET("/skills", skillH.ListCategories)
			protected.POST("/skills/categories", skillH.CreateCategory)
			protected.PUT("/skills/categories/:id", skillH.UpdateCategory)
			protected.DELETE("/skills/categories/:id", skillH.DeleteCategory)
			protected.POST("/skills", skillH.CreateSkill)
			protected.PUT("/skills/:id", skillH.UpdateSkill)
			protected.DELETE("/skills/:id", skillH.DeleteSkill)

			// Testimonials
			protected.GET("/testimonials", testimonialH.ListTestimonials)
			protected.POST("/testimonials", testimonialH.CreateTestimonial)
			protected.PUT("/testimonials/:id", testimonialH.UpdateTestimonial)
			protected.DELETE("/testimonials/:id", testimonialH.DeleteTestimonial)

			// Blog
			protected.GET("/blog", blogH.ListPosts)
			protected.POST("/blog", blogH.CreatePost)
			protected.PUT("/blog/:id", blogH.UpdatePost)
			protected.DELETE("/blog/:id", blogH.DeletePost)

			// Contact messages
			protected.GET("/messages", contactH.ListMessages)
			protected.PUT("/messages/:id/read", contactH.MarkRead)
			protected.DELETE("/messages/:id", contactH.DeleteMessage)

			// Upload
			protected.POST("/upload", uploadH.UploadFile)
		}
	}
}
