import { useCallback } from "react";
import { atom, selector, selectorFamily, useRecoilCallback, useRecoilValue, useSetRecoilState } from "recoil";
import { io } from "socket.io-client";
import toast from "react-hot-toast";
import { axiosInstance } from "../lib/axios";

const BASE_URL = "http://localhost:5001";

export const authUserState = atom({
  key: "authUserState",
  default: null,
});

export const isSigningUpState = atom({
  key: "isSigningUpState",
  default: false,
});

export const isLoggingInState = atom({
  key: "isLoggingInState",
  default: false,
});

export const isUpdatingProfileState = atom({
  key: "isUpdatingProfileState",
  default: false,
});

export const isCheckingAuthState = atom({
  key: "isCheckingAuthState",
  default: true,
});

export const onlineUsersState = atom({
  key: "onlineUsersState",
  default: [],
});

export const socketSessionState = atom({
  key: "socketSessionState",
  default: 0,
});

export const onlineUsersLookupState = selector({
  key: "onlineUsersLookupState",
  get: ({ get }) => new Set(get(onlineUsersState)),
});

export const isUserOnlineState = selectorFamily({
  key: "isUserOnlineState",
  get:
    (userId) =>
    ({ get }) => {
      if (!userId) return false;
      return get(onlineUsersLookupState).has(userId);
    },
});

let authSocket = null;

const getErrorMessage = (error, fallbackMessage) => {
  return error?.response?.data?.message || fallbackMessage;
};

const disconnectAuthSocket = () => {
  if (!authSocket) return;

  authSocket.off("getOnlineUsers");
  authSocket.disconnect();
  authSocket = null;
};

const connectAuthSocket = (userId, setOnlineUsers) => {
  if (!userId) {
    disconnectAuthSocket();
    setOnlineUsers([]);
    return;
  }

  const currentUserId = authSocket?.io?.opts?.query?.userId;
  if (authSocket?.connected && currentUserId === userId) return;

  disconnectAuthSocket();

  authSocket = io(BASE_URL, {
    query: { userId },
  });

  authSocket.connect();
  authSocket.on("getOnlineUsers", (userIds) => {
    setOnlineUsers(userIds);
  });
};

export const useAuthUser = () => useRecoilValue(authUserState);
export const useIsSigningUp = () => useRecoilValue(isSigningUpState);
export const useIsLoggingIn = () => useRecoilValue(isLoggingInState);
export const useIsUpdatingProfile = () => useRecoilValue(isUpdatingProfileState);
export const useIsCheckingAuth = () => useRecoilValue(isCheckingAuthState);
export const useOnlineUsers = () => useRecoilValue(onlineUsersState);
export const useOnlineUsersLookup = () => useRecoilValue(onlineUsersLookupState);
export const useSocketSession = () => useRecoilValue(socketSessionState);
export const useIsUserOnline = (userId) => useRecoilValue(isUserOnlineState(userId));
export const getAuthSocket = () => authSocket;

export const useAuthActions = () => {
  const setAuthUser = useSetRecoilState(authUserState);
  const setIsSigningUp = useSetRecoilState(isSigningUpState);
  const setIsLoggingIn = useSetRecoilState(isLoggingInState);
  const setIsUpdatingProfile = useSetRecoilState(isUpdatingProfileState);
  const setIsCheckingAuth = useSetRecoilState(isCheckingAuthState);
  const setOnlineUsers = useSetRecoilState(onlineUsersState);
  const setSocketSession = useSetRecoilState(socketSessionState);

  const connectSocket = useRecoilCallback(
    ({ snapshot }) =>
      async () => {
        const authUser = await snapshot.getPromise(authUserState);
        connectAuthSocket(authUser?._id, setOnlineUsers);
        setSocketSession((current) => current + 1);
      },
    [setOnlineUsers, setSocketSession]
  );

  const disconnectSocket = useCallback(() => {
    disconnectAuthSocket();
    setOnlineUsers([]);
    setSocketSession((current) => current + 1);
  }, [setOnlineUsers, setSocketSession]);

  const checkAuth = useRecoilCallback(
    () =>
      async () => {
        try {
          const res = await axiosInstance.get("/auth/check");
          setAuthUser(res.data);
          connectAuthSocket(res.data?._id, setOnlineUsers);
          setSocketSession((current) => current + 1);
        } catch (error) {
          console.log("error in checkAuth", error);
          setAuthUser(null);
          disconnectAuthSocket();
          setOnlineUsers([]);
          setSocketSession((current) => current + 1);
        } finally {
          setIsCheckingAuth(false);
        }
      },
    [setAuthUser, setIsCheckingAuth, setOnlineUsers, setSocketSession]
  );

  const signup = useRecoilCallback(
    () =>
      async (data) => {
        setIsSigningUp(true);
        try {
          const res = await axiosInstance.post("/auth/signup", data);
          setAuthUser(res.data);
          toast.success("Account Created Successfully");
          connectAuthSocket(res.data?._id, setOnlineUsers);
          setSocketSession((current) => current + 1);
        } catch (error) {
          toast.error(getErrorMessage(error, "Failed to create account"));
        } finally {
          setIsSigningUp(false);
        }
      },
    [setAuthUser, setIsSigningUp, setOnlineUsers, setSocketSession]
  );

  const login = useRecoilCallback(
    () =>
      async (data) => {
        setIsLoggingIn(true);
        try {
          const res = await axiosInstance.post("/auth/login", data);
          setAuthUser(res.data);
          toast.success("Logged in successfully");
          connectAuthSocket(res.data?._id, setOnlineUsers);
          setSocketSession((current) => current + 1);
        } catch (error) {
          toast.error(getErrorMessage(error, "Failed to log in"));
        } finally {
          setIsLoggingIn(false);
        }
      },
    [setAuthUser, setIsLoggingIn, setOnlineUsers, setSocketSession]
  );

  const logout = useRecoilCallback(
    () =>
      async () => {
        try {
          await axiosInstance.post("/auth/logout");
          setAuthUser(null);
          toast.success("Logged Out Successfully");
          disconnectAuthSocket();
          setOnlineUsers([]);
          setSocketSession((current) => current + 1);
        } catch (error) {
          toast.error(getErrorMessage(error, "Failed to log out"));
        }
      },
    [setAuthUser, setOnlineUsers, setSocketSession]
  );

  const updateProfile = useRecoilCallback(
    () =>
      async (data) => {
        setIsUpdatingProfile(true);
        try {
          const res = await axiosInstance.put("/auth/update-profile", data);
          setAuthUser(res.data);
          toast.success("Profile updated successfully");
        } catch (error) {
          console.log("error in update profile:", error);
          toast.error(getErrorMessage(error, "Failed to update profile"));
        } finally {
          setIsUpdatingProfile(false);
        }
      },
    [setAuthUser, setIsUpdatingProfile]
  );

  return {
    checkAuth,
    signup,
    login,
    logout,
    updateProfile,
    connectSocket,
    disconnectSocket,
  };
};
