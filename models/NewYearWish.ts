import mongoose, {
  Schema,
  type Model,
} from "mongoose";

// ============================================
// TYPESCRIPT INTERFACE
// ============================================

export interface INewYearWish {
  wishId: string;

  ownerHash?: string;

  gender: "male" | "female";

  sender: string;
  receiver: string;

  country: string;
  language: string;

  relationship: string;
  theme: string;

  wishIndex: number;

  greeting: {
    title: string;
    surprise: string;
    open: string;
    from: string;
    message: string;
  };

  views: number;

  createdAt: Date;
  updatedAt: Date;
}

// ============================================
// NEW YEAR WISH SCHEMA
// ============================================

const NewYearWishSchema = new Schema<INewYearWish>(
  {
    wishId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    // Browser ownership
    ownerHash: {
      type: String,
      required: false,
      select: false,
      immutable: true,
      minlength: 64,
      maxlength: 64,
    },

    gender: {
      type: String,
      enum: ["male", "female"],
      required: true,
    },

    sender: {
      type: String,
      required: true,
      trim: true,
      maxlength: 35,
    },

    receiver: {
      type: String,
      required: true,
      trim: true,
      maxlength: 35,
    },

    country: {
      type: String,
      required: true,
      uppercase: true,
      maxlength: 2,
    },

    language: {
      type: String,
      required: true,
      maxlength: 10,
    },

    relationship: {
      type: String,
      required: true,
      maxlength: 30,
    },

    theme: {
      type: String,
      required: true,
      maxlength: 20,
    },

    wishIndex: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    greeting: {
      title: {
        type: String,
        required: true,
        maxlength: 180,
      },

      surprise: {
        type: String,
        required: true,
        maxlength: 180,
      },

      open: {
        type: String,
        required: true,
        maxlength: 180,
      },

      from: {
        type: String,
        required: true,
        maxlength: 180,
      },

      message: {
        type: String,
        required: true,
        trim: true,
        maxlength: 500,
      },
    },

    views: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  {
    timestamps: true,

    collection: "newyearwishes",
  }
);

// ============================================
// DATABASE INDEXES
// ============================================

// Personal wishes dashboard

NewYearWishSchema.index({
  ownerHash: 1,
  createdAt: -1,
  _id: -1,
});

// Admin dashboard sorting

NewYearWishSchema.index({
  createdAt: -1,
  _id: -1,
});

// ============================================
// HANDLE OUTDATED DEVELOPMENT MODEL
// ============================================

if (process.env.NODE_ENV === "development") {
  const existingModel =
    mongoose.models.NewYearWish;

  if (
    existingModel &&
    !existingModel.schema.path("ownerHash")
  ) {
    mongoose.deleteModel("NewYearWish");

    console.log(
      "♻️ Removed outdated NewYearWish model cache"
    );
  }
}

// ============================================
// REGISTER MODEL
// ============================================

const NewYearWish: Model<INewYearWish> =
  (mongoose.models.NewYearWish as
    | Model<INewYearWish>
    | undefined) ??
  mongoose.model<INewYearWish>(
    "NewYearWish",
    NewYearWishSchema
  );

// ============================================
// DEVELOPMENT VERIFICATION
// ============================================

if (process.env.NODE_ENV === "development") {
  console.log(
    "========== NEW YEAR MODEL =========="
  );

  console.log(
    "Collection:",
    NewYearWish.collection.name
  );

  console.log(
    "Owner Hash Available:",
    Boolean(
      NewYearWish.schema.path("ownerHash")
    )
  );

  console.log(
    "===================================="
  );
}

export default NewYearWish;