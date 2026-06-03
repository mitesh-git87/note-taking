const Document = require("../models/document.model");

async function createDocument(req, res) {
  try {
    const { title, owner } = req.body;

    const document = await Document.create({
      title,
      owner,
      content: "",
      versionHistory: [],
    });

    res.status(201).json({
      message: "Document created successfully",
      document,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error creating document",
      error: error.message,
    });
  }
}

async function getDocument(req, res) {
  try {
    const { id } = req.params;

    const document = await Document.findById(id);

    if (!document) {
      return res.status(404).json({
        message: "Document not found",
      });
    }

    res.status(200).json({
      message: "Document fetched successfully",
      document,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching document",
      error: error.message,
    });
  }
}

async function updateDocument(req, res) {
  try {
    const { id } = req.params;
    const { content } = req.body;

    const document = await Document.findByIdAndUpdate(
      id,
      {
        content,
        $push: {
          versionHistory: {
            content,
            savedAt: new Date(),
          },
        },
      },
      { new: true }
    );

    if (!document) {
      return res.status(404).json({
        message: "Document not found",
      });
    }

    res.status(200).json({
      message: "Document updated successfully",
      document,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating document",
      error: error.message,
    });
  }
}

async function shareDocument(req, res) {
  try {
    const { id } = req.params;
    const { userId, permission } = req.body;

    const document = await Document.findByIdAndUpdate(
      id,
      {
        $push: {
          sharedWith: {
            userId,
            permission,
          },
        },
      },
      { new: true }
    );

    if (!document) {
      return res.status(404).json({
        message: "Document not found",
      });
    }

    res.status(200).json({
      message: "Document shared successfully",
      document,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error sharing document",
      error: error.message,
    });
  }
}

async function getVersionHistory(req, res) {
  try {
    const { id } = req.params;

    const document = await Document.findById(id).select("versionHistory");

    if (!document) {
      return res.status(404).json({
        message: "Document not found",
      });
    }

    res.status(200).json({
      message: "Version history fetched successfully",
      versionHistory: document.versionHistory,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching version history",
      error: error.message,
    });
  }
}

module.exports = {
  createDocument,
  getDocument,
  updateDocument,
  shareDocument,
  getVersionHistory,
};