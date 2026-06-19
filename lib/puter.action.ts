import { puter } from "@heyputer/puter.js";

export const signIn = async () => {
  try {
    const user = await puter.auth.signIn();
    console.log("User signed in:", user);
    return user;
  } catch (error) {
    console.error("Sign in failed:", error);
  }
};

export const signOut = async () => {
  try {
    puter.auth.signOut();
    console.log("User signed out");
  } catch (error) {
    console.error("Sign out failed:", error);
  }
};

export const getCurrentUser = async () => {
  try {
    return await puter.auth.getUser();
  } catch (error) {
    console.error("Failed to get user:", error);
    return null;
  }
};

export const isAuthenticated = async () => {
  try {
    const user = await puter.auth.getUser();
    return !!user;
  } catch (error) {
    return false;
  }
};
