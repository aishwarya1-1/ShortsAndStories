import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { sendContactFormEmail } from "./lib/email";
import { z } from "zod";

// Contact form validation schema
const contactFormSchema = z.object({
  name: z.string().min(1, "Name is required").max(100, "Name too long"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(10, "Message must be at least 10 characters").max(1000, "Message too long")
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      // Validate request body
      const validatedData = contactFormSchema.parse(req.body);
      
      // Send email
      const emailSent = await sendContactFormEmail(validatedData);
      
      if (emailSent) {
        res.json({ 
          success: true, 
          message: "Thank you for your message! We'll get back to you soon." 
        });
      } else {
        res.status(500).json({ 
          success: false, 
          message: "Sorry, there was an issue sending your message. Please try again or contact us directly." 
        });
      }
    } catch (error) {
      console.error("Contact form error:", error);
      
      // Handle validation errors
      if (error instanceof z.ZodError) {
        res.status(400).json({
          success: false,
          message: "Please check your form inputs",
          errors: error.errors.map(e => ({ field: e.path[0], message: e.message }))
        });
      } else {
        res.status(500).json({ 
          success: false, 
          message: "An unexpected error occurred. Please try again." 
        });
      }
    }
  });

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  const httpServer = createServer(app);

  return httpServer;
}
