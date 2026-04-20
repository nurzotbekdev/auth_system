import instance from "./api";

interface RegisterData {
  name: string;
  surname: string;
  address: string;
  phone: string;
  email: string;
  password: string;
}

interface LoginData {
  email: string;
  password: string;
}

export async function registerUser(formData: RegisterData) {
  try {
    const res = await instance.post("/register", formData);
    return res.data;
  } catch (error: any) {
    throw error.response?.data || "Xatolik yuz berdi";
  }
}

export async function loginUser(formData: LoginData) {
  try {
    const res = await instance.post("/login", formData);
    return res.data;
  } catch (error: any) {
    throw error.response?.data || "Xatolik yuz berdi";
  }
}

export async function refreshToken() {
  try {
    const res = await instance.post("/refresh", {}, { withCredentials: true });
    return res.data.access_token;
  } catch (error: any) {
    throw error.response?.data || "Xatolik yuz berdi";
  }
}

export async function myProfile() {
  try {
    const res = await instance.get("/profile");
    return res.data;
  } catch (error: any) {
    throw error.response?.data || "Xatolik yuz berdi";
  }
}

export async function updateProfile(data: any) {
  try {
    const res = await instance.put("/profile", data);
    return res.data;
  } catch (error: any) {
    throw error.response?.data || "Xatolik yuz berdi";
  }
}

export async function logoutUser() {
  try {
    const res = await instance.post("/logout");
    return res.data;
  } catch (error: any) {
    throw error.response?.data || "Xatolik yuz berdi";
  }
}
