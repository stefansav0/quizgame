import mongoose from "mongoose";

const AdEventSchema = new mongoose.Schema({
  _id: {
    type: String,
    required: true,
  },

  expiresAt: {
    type: Date,
    required: true,
  },
});

AdEventSchema.index(
  { expiresAt: 1 },
  { expireAfterSeconds: 0 }
);

export default mongoose.models.AdEvent ||
  mongoose.model("AdEvent", AdEventSchema);