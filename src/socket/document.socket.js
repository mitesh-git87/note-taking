const Document = require("../models/document.model");

const lastHistorySave = {};

async function getLastVersionContent(documentId) {
  const document = await Document.findById(documentId).select("versionHistory");

  if (!document || document.versionHistory.length === 0) {
    return null;
  }

  return document.versionHistory[document.versionHistory.length - 1].content;
}

function documentSocket(io) {
  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    socket.on("join-document", async (documentId) => {
      try {
        const document = await Document.findById(documentId);

        if (!document) {
          socket.emit("document-error", "Document not found");
          return;
        }

        socket.join(documentId);

        socket.emit("load-document", {
          documentId: document._id,
          title: document.title,
          content: document.content,
        });

        socket.to(documentId).emit("user-joined", {
          socketId: socket.id,
          message: "A user joined the document",
        });
      } catch (error) {
        socket.emit("document-error", error.message);
      }
    });

    socket.on("send-changes", ({ documentId, content }) => {
      socket.to(documentId).emit("receive-changes", {
        content,
        changedBy: socket.id,
      });
    });

    socket.on("auto-save", async ({ documentId, content }) => {
      try {
        const now = Date.now();
        const lastSaved = lastHistorySave[documentId] || 0;

        const shouldCheckHistory = now - lastSaved >= 10000;

        const updateQuery = {
          content,
        };

        if (shouldCheckHistory) {
          const lastVersionContent = await getLastVersionContent(documentId);

          if (lastVersionContent !== content) {
            updateQuery.$push = {
              versionHistory: {
                content,
                savedAt: new Date(),
              },
            };
          }

          lastHistorySave[documentId] = now;
        }

        await Document.findByIdAndUpdate(documentId, updateQuery);

        socket.emit("saved", {
          message: "Document auto-saved",
          savedAt: new Date(),
        });
      } catch (error) {
        socket.emit("document-error", error.message);
      }
    });

    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);
    });
  });
}

module.exports = documentSocket;