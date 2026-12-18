import mongoose from "mongoose";

export const placements = [
  "HOME_TOP",
  "HOME_MIDDLE",
  "HOME_BOTTOM",
  "HOME_SIDEBAR",
  "ARTICLE_TOP",
  "ARTICLE_MIDDLE",
  "ARTICLE_BOTTOM",
  "ARTICLE_SIDEBAR",
];

function validUrl(value) {
  try {
    const url = new URL(value);

    return (
      ["http:", "https:"].includes(url.protocol) &&
      !url.username &&
      !url.password
    );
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
      trim: true,
      validate: validUrl,
    },

    targetUrl: {
      type: String,
      required: true,
      trim: true,
      validate: validUrl,
    },

    placement: {
      type: String,
      enum: placements,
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
      validate: (values) =>
        Array.isArray(values) &&
        values.length > 0 &&
        values.every(
          (code) =>
            code === "ALL" ||
            /^[A-Z]{2}$/.test(code)
        ) &&
        (!values.includes("ALL") ||
          values.length === 1),
    },

    priority: {
      type: Number,
      default: 1,
      min: 1,
      max: 100,
      validate: Number.isInteger,
    },

    // Advertisement creative format

    creativeFormat: {
      type: String,
      enum: ["banner", "product"],
      default: "banner",
    },

    description: {
      type: String,
      trim: true,
      maxlength: 180,
      default: "",
    },

    price: {
      type: Number,
      min: 0,
      max: 1000000000,
      default: null,
    },

    originalPrice: {
      type: Number,
      min: 0,
      max: 1000000000,
      default: null,
    },

    currency: {
      type: String,
      enum: [
        "INR",
        "USD",
        "GBP",
        "EUR",
        "CAD",
        "AUD",
      ],
      default: "INR",
    },

    ctaText: {
      type: String,
      trim: true,
      maxlength: 30,
      default: "Shop Now",
    },

    startDate: {
      type: Date,
      required: true,
    },

    endDate: {
      type: Date,
      required: true,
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
  },
  {
    timestamps: true,
  }
);

// Campaign validation

AdSchema.pre("validate", function () {
  if (
    this.startDate &&
    this.endDate &&
    this.endDate < this.startDate
  ) {
    this.invalidate(
      "endDate",
      "End date must be on or after start date"
    );
  }

  if (this.creativeFormat === "product") {
    if (
      !Number.isFinite(this.price) ||
      this.price < 0
    ) {
      this.invalidate(
        "price",
        "Product price is required"
      );
    }

    if (
      this.originalPrice != null &&
      (
        !Number.isFinite(this.originalPrice) ||
        this.originalPrice < this.price
      )
    ) {
      this.invalidate(
        "originalPrice",
        "Original price cannot be less than sale price"
      );
    }

    if (!this.ctaText) {
      this.invalidate(
        "ctaText",
        "Button text is required"
      );
    }
  }
});

AdSchema.index({
  placement: 1,
  status: 1,
  startDate: 1,
  endDate: 1,
});

export default mongoose.models.Ad ||
  mongoose.model("Ad", AdSchema);