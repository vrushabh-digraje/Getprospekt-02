import Article from "../models/Article.js";
import { escapeRegex } from "../utils/escapeRegex.js";

// GET /api/articles
export const getArticles = async (req, res) => {
  try {
    const { category, search } = req.query;
    const query = {};

    if (category) {
      query.category = new RegExp(escapeRegex(category), "i");
    }

    if (search) {
      query.$or = [
        { title: new RegExp(escapeRegex(search), "i") },
        { description: new RegExp(escapeRegex(search), "i") },
        { author: new RegExp(escapeRegex(search), "i") },
      ];
    }

    const articles = await Article.find(query).sort({ createdAt: -1 });
    res.json(articles);
  } catch (error) {
    console.error("Failed to fetch articles" + ":", error.message);
    res.status(500).json({ message: "Failed to fetch articles" });
  }
};

// GET /api/articles/:slug
export const getArticleBySlug = async (req, res) => {
  try {
    const article = await Article.findOne({ slug: req.params.slug });
    if (!article) {
      return res.status(404).json({ message: "Article not found" });
    }
    res.json(article);
  } catch (error) {
    console.error("Failed to fetch article" + ":", error.message);
    res.status(500).json({ message: "Failed to fetch article" });
  }
};

// POST /api/articles (Protected)
export const createArticle = async (req, res) => {
  try {
    const { title, slug, category, author, description, heroImage, intro, sections, authorBio, isGuestAuthor } = req.body;

    const generatedSlug = slug || title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

    const article = await Article.create({
      title,
      slug: generatedSlug,
      category,
      author: author || "GETprospeKt",
      description,
      heroImage: heroImage || "/images/photo-1556761175-b413da4baf72.webp",
      intro,
      sections: sections || [],
      authorBio,
      isGuestAuthor: Boolean(isGuestAuthor),
    });

    res.status(201).json(article);
  } catch (error) {
    console.error("Failed to create article" + ":", error.message);
    res.status(400).json({ message: "Failed to create article" });
  }
};

// PUT /api/articles/:id (Protected)
export const updateArticle = async (req, res) => {
  try {
    const article = await Article.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!article) {
      return res.status(404).json({ message: "Article not found" });
    }
    res.json(article);
  } catch (error) {
    console.error("Failed to update article" + ":", error.message);
    res.status(400).json({ message: "Failed to update article" });
  }
};

// DELETE /api/articles/:id (Protected)
export const deleteArticle = async (req, res) => {
  try {
    const article = await Article.findByIdAndDelete(req.params.id);
    if (!article) {
      return res.status(404).json({ message: "Article not found" });
    }
    res.json({ message: "Article deleted successfully" });
  } catch (error) {
    console.error("Failed to delete article" + ":", error.message);
    res.status(500).json({ message: "Failed to delete article" });
  }
};
