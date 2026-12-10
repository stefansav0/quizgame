import mongoose from "mongoose";

function isValidUrl(value) {
  try {
    const url = new URL(value);
    return ["https:", "http:"].includes(url.protocol);
  } catch {
    return false;
  }
}

const AdSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    advertiser: {
      type: String,
      required: true,
      trim: true,
    },

    image: {
      type: String,
      required: true,
      validate: isValidUrl,
    },

    targetUrl: {
      type: String,
      required: true,
      validate: isValidUrl,
    },

    placement: {
      type: String,
      enum: [
        "HOME_TOP",
        "HOME_MIDDLE",
        "HOME_BOTTOM",
        "HOME_SIDEBAR",

        "ARTICLE_TOP",
        "ARTICLE_MIDDLE",
        "ARTICLE_BOTTOM",
        "ARTICLE_SIDEBAR",
      ],
      required: true,
    },

    adType: {
      type: String,
      enum: ["house", "direct", "affiliate"],
      default: "house",
    },

    countries: {
      type: [String],
      default: ["ALL"],
    },

    startDate: {
      type: Date,
      required: true,
    },

    endDate: {
      type: Date,
      required: true,
      validate: {
        validator: function (value) {
          return !this.startDate ||
            value >= this.startDate;
        },
        message: "End date must be after start date",
      },
    },

    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },

    impressions: {
      type: Number,
      default: 0,
      min: 0,
    },

    clicks: {
      type: Number,
      default: 0,
      min: 0,
    },

    priority: {
      type: Number,
      default: 1,
      min: 1,
    },
  },
  {
    timestamps: true,
  }
);

AdSchema.index({
  placement: 1,
  status: 1,
  startDate: 1,
  endDate: 1,
});

export default mongoose.models.Ad ||
  mongoose.model("Ad", AdSchema);