import mongoose, { Schema, type Model } from "mongoose";

export interface INewYearWish {
  wishId: string;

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

const NewYearWishSchema = new Schema<INewYearWish>(
  {
    wishId: {
      type: String,
      required: true,
      unique: true,
      index: true,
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
    },
  },
  {
    timestamps: true,
    collection: "newyearwishes",
  }
);

const NewYearWish =
  (mongoose.models.NewYearWish as
    | Model<INewYearWish>
    | undefined) ||
  mongoose.model<INewYearWish>(
    "NewYearWish",
    NewYearWishSchema
  );

export default NewYearWish;