import { supabase } from "./dataProvider";
import { AuthProvider } from "react-admin";

// decodes the JWT and returns the payload
const decodeJwt = (token: string): Record<string, unknown> => {
  try {
    return JSON.parse(atob(token.split(".")[1]));
  } catch {
    return {};
  }
};

export const authProvider: AuthProvider = {


  async login({ email, password }: { email: string; password: string }) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw new Error(error.message);

    const payload = decodeJwt(data.session.access_token);
    const appMetadata = payload.app_metadata as Record<string, any> | undefined;
    const role = appMetadata?.role;

    if (!role) {
      await supabase.auth.signOut();
      throw new Error("Could not verify account. Please try again.");
    }

    if (role !== "admin") {
      await supabase.auth.signOut();
      throw new Error("Access denied. Admin accounts only.");
    }
  },

  
  async logout() {
    await supabase.auth.signOut();
  },

  
  async checkAuth() {
    try{
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) throw new Error("No session found");
    } catch (err) {
      throw new Error("Authentication required");
    }
  },

  
  async checkError({ status }: { status: number }) {
    if (status === 401 || status === 403) {
      await supabase.auth.signOut();
      throw new Error("Session expired. Please log in again.");
    }
  },

  
  async getPermissions() {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return null;

      const payload = decodeJwt(session.access_token);
      const appMetadata = payload.app_metadata as any;
      return appMetadata?.role ?? null;
    } catch (err) {
      return null;
    }
  },


  async getIdentity() {
    const { data: { session } } = await supabase.auth.getSession();
    const user = session?.user;

    if (!user) throw new Error("Not authenticated");

    const { data: profile } = await supabase
      .from("profiles")
      .select("email, avatar_url")
      .eq("id", user.id)
      .single();

    return {
      id: user.id,
      fullName: profile?.email ?? user.email ?? "Admin",
      avatar: profile?.avatar_url ?? undefined,
    };
  },

};