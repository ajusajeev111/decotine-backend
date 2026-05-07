import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    email: v.string(),
    full_name: v.string(),
    product_type: v.union(
      v.literal("CIGARETTES"), v.literal("VAPING"),
      v.literal("SMOKELESS"), v.literal("MULTIPLE")
    ),
    usage_frequency: v.union(
      v.literal("A_FEW_TIMES_WEEK"), v.literal("DAILY_UNDER_10"),
      v.literal("DAILY_10_20"), v.literal("DAILY_OVER_20")
    ),
    nicotine_years: v.float64(),
    quit_goal: v.union(
      v.literal("QUIT_COMPLETELY"), v.literal("REDUCE_SIGNIFICANTLY"),
      v.literal("BE_MINDFUL"), v.literal("UNSURE")
    ),
    quit_date: v.optional(v.number()),       // Unix ms
    base_daily_cost: v.float64(),
    currency_code: v.string(),
    onboarding_complete: v.boolean(),
  }).index("by_email", ["email"]),

  logs: defineTable({
    user_id: v.id("users"),
    log_type: v.union(
      v.literal("URGE_ONLY"),
      v.literal("USAGE_EVENT"),
      v.literal("CHECK_IN")
    ),
    context: v.union(
      v.literal("HOME"), v.literal("WORK"), v.literal("SOCIAL"),
      v.literal("CAR"), v.literal("OUTSIDE"), v.literal("OTHER")
    ),
    mood: v.union(
      v.literal("DISTRESSED"), v.literal("ANGRY"), v.literal("NEUTRAL"),
      v.literal("HAPPY"), v.literal("EXCITED")
    ),
    was_resisted: v.boolean(),
    usage_quantity: v.optional(v.number()),
    notes: v.optional(v.string()),
    // timestamp is implicit via _creationTime, but store explicitly for queries
    timestamp: v.number(),
  })
    .index("by_user", ["user_id"])
    .index("by_user_and_time", ["user_id", "timestamp"])
    .index("by_user_resisted", ["user_id", "was_resisted"]),

  emergency_sessions: defineTable({
    user_id: v.id("users"),
    start_time: v.number(),
    duration_seconds: v.optional(v.number()),
    completed: v.boolean(),
    exit_action: v.optional(v.union(
      v.literal("LOGGED_WIN"),
      v.literal("LOGGED_SLIP"),
      v.literal("ABANDONED")
    )),
  }).index("by_user", ["user_id"]),
});