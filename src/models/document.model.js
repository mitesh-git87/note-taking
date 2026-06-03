const mongoose = require("mongoose");

const versionSchema = new mongoose.Schema(
  {
    content: {
      type: String,
      default: "",
    },
    savedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: false }
);

const documentSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      default: "Untitled Document",
    },

    content: {
      type: String,
      default: "",
    },

    owner: {
      type: String,
      default: "guest-user",
    },

    sharedWith: [
      {
        userId: String,
        permission: {
          type: String,
          enum: ["viewer", "editor"],
          default: "viewer",
        },
      },
    ],

    versionHistory: [versionSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Document", documentSchema);