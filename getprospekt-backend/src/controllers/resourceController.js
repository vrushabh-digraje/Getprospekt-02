import Resource from "../models/Resource.js";
import { escapeRegex } from "../utils/escapeRegex.js";

// GET /api/resources
export const getResources = async (req, res) => {
  try {
    const { type, category } = req.query;
    const query = {};
    if (type) query.type = type;
    if (category) query.category = new RegExp(escapeRegex(category), "i");

    const resources = await Resource.find(query).sort({ createdAt: -1 });
    res.json(resources);
  } catch (error) {
    console.error("Failed to fetch resources" + ":", error.message);
    res.status(500).json({ message: "Failed to fetch resources" });
  }
};

// GET /api/resources/:id
export const getResourceById = async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id);
    if (!resource) return res.status(404).json({ message: "Resource not found" });
    res.json(resource);
  } catch (error) {
    console.error("Failed to fetch resource" + ":", error.message);
    res.status(500).json({ message: "Failed to fetch resource" });
  }
};

// POST /api/resources (Protected)
export const createResource = async (req, res) => {
  try {
    const { title, type, category, summary, content, coverImage, fileUrl, downloadFileName, downloadFileType, downloadContent, formConfig, externalUrl } = req.body;
    const resource = await Resource.create({
      title,
      type,
      category,
      summary,
      content,
      coverImage,
      fileUrl,
      downloadFileName,
      downloadFileType,
      downloadContent: downloadContent || "",
      formConfig: formConfig || null,
      externalUrl,
    });
    res.status(201).json(resource);
  } catch (error) {
    console.error("Failed to create resource" + ":", error.message);
    res.status(400).json({ message: "Failed to create resource" });
  }
};

// PUT /api/resources/:id (Protected)
export const updateResource = async (req, res) => {
  try {
    const resource = await Resource.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!resource) return res.status(404).json({ message: "Resource not found" });
    res.json(resource);
  } catch (error) {
    console.error("Failed to update resource" + ":", error.message);
    res.status(400).json({ message: "Failed to update resource" });
  }
};

// DELETE /api/resources/:id (Protected)
export const deleteResource = async (req, res) => {
  try {
    const resource = await Resource.findByIdAndDelete(req.params.id);
    if (!resource) return res.status(404).json({ message: "Resource not found" });
    res.json({ message: "Resource deleted successfully" });
  } catch (error) {
    console.error("Failed to delete resource" + ":", error.message);
    res.status(500).json({ message: "Failed to delete resource" });
  }
};

// POST /api/resources/:id/download (Public)
export const recordDownload = async (req, res) => {
  try {
    const resource = await Resource.findByIdAndUpdate(
      req.params.id,
      { $inc: { downloadCount: 1 } },
      { new: true }
    );
    if (!resource) return res.status(404).json({ message: "Resource not found" });
    res.json({ downloadCount: resource.downloadCount });
  } catch (error) {
    console.error("[Download Count Error]:", error.message);
    res.status(500).json({ message: "Failed to record download" });
  }
};
