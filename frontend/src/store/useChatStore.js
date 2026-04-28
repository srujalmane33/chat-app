import { useCallback, useEffect } from "react";
import {
  atom,
  atomFamily,
  selector,
  selectorFamily,
  useRecoilCallback,
  useRecoilValue,
  useSetRecoilState,
} from "recoil";
import toast from "react-hot-toast";
import { axiosInstance } from "../lib/axios";
import { getAuthSocket, onlineUsersLookupState, socketSessionState } from "./useAuthStore";

const getErrorMessage = (error, fallbackMessage) => {
  return error?.response?.data?.message || fallbackMessage;
};

const normalizeUsers = (users) => {
  const userIds = [];
  const usersById = {};

  users.forEach((user) => {
    userIds.push(user._id);
    usersById[user._id] = user;
  });

  return { userIds, usersById };
};

export const userIdsState = atom({
  key: "userIdsState",
  default: [],
});

export const usersByIdState = atom({
  key: "usersByIdState",
  default: {},
});

export const selectedUserIdState = atom({
  key: "selectedUserIdState",
  default: null,
});

export const conversationMessagesState = atomFamily({
  key: "conversationMessagesState",
  default: [],
});

export const conversationMessagesLoadedState = atomFamily({
  key: "conversationMessagesLoadedState",
  default: false,
});

export const conversationMessagesLoadingState = atomFamily({
  key: "conversationMessagesLoadingState",
  default: false,
});

export const isUsersLoadingState = atom({
  key: "isUsersLoadingState",
  default: false,
});

export const userState = selectorFamily({
  key: "userState",
  get:
    (userId) =>
    ({ get }) => {
      if (!userId) return null;
      return get(usersByIdState)[userId] || null;
    },
});

export const selectedUserState = selector({
  key: "selectedUserState",
  get: ({ get }) => {
    const selectedUserId = get(selectedUserIdState);
    if (!selectedUserId) return null;
    return get(userState(selectedUserId));
  },
});

export const selectedConversationMessagesState = selector({
  key: "selectedConversationMessagesState",
  get: ({ get }) => {
    const selectedUserId = get(selectedUserIdState);
    if (!selectedUserId) return [];
    return get(conversationMessagesState(selectedUserId));
  },
});

export const selectedConversationLoadingState = selector({
  key: "selectedConversationLoadingState",
  get: ({ get }) => {
    const selectedUserId = get(selectedUserIdState);
    if (!selectedUserId) return false;
    return get(conversationMessagesLoadingState(selectedUserId));
  },
});

export const isSelectedUserState = selectorFamily({
  key: "isSelectedUserState",
  get:
    (userId) =>
    ({ get }) =>
      Boolean(userId) && get(selectedUserIdState) === userId,
});

export const visibleUserIdsState = selectorFamily({
  key: "visibleUserIdsState",
  get:
    (showOnlineOnly) =>
    ({ get }) => {
      const userIds = get(userIdsState);

      if (!showOnlineOnly) return userIds;

      const onlineUsersLookup = get(onlineUsersLookupState);
      return userIds.filter((userId) => onlineUsersLookup.has(userId));
    },
});

export const useUserIds = () => useRecoilValue(userIdsState);
export const useSelectedUserId = () => useRecoilValue(selectedUserIdState);
export const useSelectedUser = () => useRecoilValue(selectedUserState);
export const useSelectedConversationMessages = () => useRecoilValue(selectedConversationMessagesState);
export const useIsUsersLoading = () => useRecoilValue(isUsersLoadingState);
export const useIsMessagesLoading = () => useRecoilValue(selectedConversationLoadingState);
export const useVisibleUserIds = (showOnlineOnly) => useRecoilValue(visibleUserIdsState(showOnlineOnly));
export const useUser = (userId) => useRecoilValue(userState(userId));
export const useIsSelectedUser = (userId) => useRecoilValue(isSelectedUserState(userId));

export const useChatActions = () => {
  const setUserIds = useSetRecoilState(userIdsState);
  const setUsersById = useSetRecoilState(usersByIdState);
  const setSelectedUserId = useSetRecoilState(selectedUserIdState);
  const setIsUsersLoading = useSetRecoilState(isUsersLoadingState);

  const getUsers = useRecoilCallback(
    ({ snapshot }) =>
      async () => {
        setIsUsersLoading(true);
        try {
          const res = await axiosInstance.get("/messages/users");
          const { userIds, usersById } = normalizeUsers(res.data);

          setUserIds(userIds);
          setUsersById(usersById);

          const selectedUserId = await snapshot.getPromise(selectedUserIdState);
          const hasSelectedUser = userIds.includes(selectedUserId);

          if (selectedUserId && !hasSelectedUser) {
            setSelectedUserId(null);
          }
        } catch (error) {
          toast.error(getErrorMessage(error, "Failed to load contacts"));
        } finally {
          setIsUsersLoading(false);
        }
      },
    [setIsUsersLoading, setSelectedUserId, setUserIds, setUsersById]
  );

  const getMessages = useRecoilCallback(
    ({ snapshot, set }) =>
      async (userId, options = {}) => {
        if (!userId) return;

        const { force = false } = options;
        const hasLoadedMessages = await snapshot.getPromise(conversationMessagesLoadedState(userId));

        if (hasLoadedMessages && !force) return;

        set(conversationMessagesLoadingState(userId), true);
        try {
          const res = await axiosInstance.get(`/messages/${userId}`);
          set(conversationMessagesState(userId), res.data);
          set(conversationMessagesLoadedState(userId), true);
        } catch (error) {
          toast.error(getErrorMessage(error, "Failed to load messages"));
        } finally {
          set(conversationMessagesLoadingState(userId), false);
        }
      },
    []
  );

  const sendMessage = useRecoilCallback(
    ({ snapshot, set }) =>
      async (messageData) => {
        const selectedUserId = await snapshot.getPromise(selectedUserIdState);

        if (!selectedUserId) return;

        try {
          const res = await axiosInstance.post(`/messages/send/${selectedUserId}`, messageData);
          set(conversationMessagesState(selectedUserId), (currentMessages) => [...currentMessages, res.data]);
          set(conversationMessagesLoadedState(selectedUserId), true);
        } catch (error) {
          toast.error(getErrorMessage(error, "Failed to send message"));
          throw error;
        }
      },
    []
  );

  const setSelectedUser = useCallback(
    (selectedUser) => {
      setSelectedUserId(selectedUser?._id || null);
    },
    [setSelectedUserId]
  );

  return {
    getUsers,
    getMessages,
    sendMessage,
    setSelectedUser,
  };
};

export const useSubscribeToMessages = (authUserId) => {
  const socketSession = useRecoilValue(socketSessionState);
  const setUsersById = useSetRecoilState(usersByIdState);

  const appendIncomingMessage = useRecoilCallback(
    ({ set, snapshot }) =>
      async (message) => {
        const conversationUserId = message.senderId === authUserId ? message.receiverId : message.senderId;
        if (!conversationUserId) return;

        set(conversationMessagesState(conversationUserId), (currentMessages) => {
          const alreadyExists = currentMessages.some((currentMessage) => currentMessage._id === message._id);
          if (alreadyExists) return currentMessages;
          return [...currentMessages, message];
        });
        set(conversationMessagesLoadedState(conversationUserId), true);

        const existingUser = await snapshot.getPromise(userState(conversationUserId));
        if (existingUser) return;

        setUsersById((currentUsersById) => ({
          ...currentUsersById,
          [conversationUserId]: currentUsersById[conversationUserId] || {
            _id: conversationUserId,
            fullName: "Unknown user",
            profilePic: "",
          },
        }));
      },
    [authUserId, setUsersById]
  );

  useEffect(() => {
    const socket = getAuthSocket();
    if (!socket) return;

    const handleIncomingMessage = (message) => {
      appendIncomingMessage(message);
    };

    socket.on("newMessage", handleIncomingMessage);

    return () => {
      socket.off("newMessage", handleIncomingMessage);
    };
  }, [appendIncomingMessage, socketSession]);
};
