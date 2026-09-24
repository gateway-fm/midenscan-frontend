// REVIEW_OPENSOURCE: REMOVE
export const IS_LOCAL_DEV = process.env.NODE_ENV === "development";
export const IS_SERVER_SIDE = typeof window === "undefined";

export const ERROR_MESSAGE_DEFAULT = "An unexpected error occurred. Please refresh and try again.";
