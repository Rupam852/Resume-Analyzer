import prisma from '../config/db.js';

/**
 * Returns the configured daily scan credit limit (default: 5).
 */
export function getDailyCreditLimit() {
  const parsed = parseInt(process.env.DAILY_SCAN_CREDITS || '5', 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 5;
}

/**
 * Checks whether a timestamp belongs to an earlier UTC calendar day than today.
 */
function isPreviousUtcDay(dateValue, now = new Date()) {
  if (!dateValue) return true;
  const resetDay = new Date(dateValue).toISOString().slice(0, 10);
  const currentDay = now.toISOString().slice(0, 10);
  return resetDay !== currentDay;
}

/**
 * Ensures the user's daily credits are reset if a new UTC day has started.
 * Returns the updated user record.
 */
export async function syncUserDailyCredits(user) {
  const limit = getDailyCreditLimit();
  const now = new Date();

  if (isPreviousUtcDay(user.creditsResetAt, now)) {
    return prisma.user.update({
      where: { id: user.id },
      data: {
        dailyCredits: limit,
        creditsResetAt: now
      }
    });
  }

  return user;
}
